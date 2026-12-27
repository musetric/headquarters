import { createHash } from 'node:crypto';
import { chmodSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const usage = `Tracks, lyrics, datasets and other downloaded files that every task of the workspace shares.

node headquarters/scripts/assets.mjs find <the page's URL, or words of the title, the author or a file's name>
node headquarters/scripts/assets.mjs record <the page's URL> --title <title> --author <author> --license <license> [--note <note>]...
node headquarters/scripts/assets.mjs check

find    prints what is there, and for a URL that is not there the folder to download into.
record  writes source.json for the files that lie in the folder of the page, and makes them read-only.
        Run again after adding a file; an option left out keeps what was recorded.
check   lists what is not recorded, lost or changed in size.

--root <folder> names a workspace root other than the parent of headquarters.`;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    root: { type: 'string', default: join(dirname(fileURLToPath(import.meta.url)), '..', '..') },
    title: { type: 'string' },
    author: { type: 'string' },
    license: { type: 'string' },
    note: { type: 'string', multiple: true },
  },
});
const [command, ...words] = positionals;
const assets = join(resolve(values.root), 'assets');
const recordName = 'source.json';
const required = ['page', 'title', 'author', 'license'];

const isUrl = (text) => /^https?:\/\//i.test(text);

const sameForm = (page) => {
  const { hostname, pathname, search } = new URL(page);
  return `${hostname.replace(/^www\./, '')}${pathname.replace(/\/+$/, '')}${search}`;
};

const folderOf = (page) => {
  const url = new URL(page);
  const name = decodeURIComponent(`${url.pathname}${url.search}`)
    .replace(/[^\p{L}\p{N}._]+/gu, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
  return join(assets, url.hostname.replace(/^www\./, ''), name === '' ? 'home' : name);
};

const foldersIn = (path) =>
  existsSync(path)
    ? readdirSync(path, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => join(path, entry.name))
    : [];

const filesIn = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(folder, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .filter((path) => path !== recordName && !path.endsWith('.part'))
    .sort();

const readRecord = (folder) => {
  const path = join(folder, recordName);
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : undefined;
};

const shown = (folder) => relative(resolve(values.root), folder).replaceAll('\\', '/');

const describe = (folder, record) => {
  const megabytes = record.files.reduce((sum, file) => sum + file.size, 0) / 1e6;
  return `${shown(folder)}\n  ${record.author}: ${record.title}\n  ${record.license}; ${record.files.length} files, ${megabytes.toFixed(1)} MB`;
};

const find = () => {
  if (words.length === 1 && isUrl(words[0])) {
    const folder = folderOf(words[0]);
    const record = readRecord(folder);
    if (record !== undefined) {
      console.log(describe(folder, record));
      return 0;
    }
    const state = existsSync(folder) ? 'There without a record: another task may be downloading it' : 'Not there: download it into this folder and record it';
    console.log(`${state}\n${shown(folder)}`);
    return 1;
  }
  const wanted = words.join(' ').toLowerCase().split(/\s+/);
  const found = foldersIn(assets)
    .flatMap(foldersIn)
    .map((folder) => ({ folder, record: readRecord(folder) }))
    .filter(({ record }) => {
      if (record === undefined) {
        return false;
      }
      const text = [record.page, record.title, record.author, ...record.files.map((file) => file.path)].join(' ').toLowerCase();
      return wanted.every((word) => text.includes(word));
    });
  console.log(found.length === 0 ? 'Nothing found' : found.map(({ folder, record }) => describe(folder, record)).join('\n'));
  return found.length === 0 ? 1 : 0;
};

const hashOf = async (path) => {
  const hash = createHash('sha256');
  await pipeline(createReadStream(path), hash);
  return hash.digest('hex');
};

const record = async () => {
  const [page] = words;
  if (words.length !== 1 || !isUrl(page)) {
    console.error('record needs the URL of one page');
    return 1;
  }
  const folder = folderOf(page);
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
  const known = readRecord(folder);
  if (known !== undefined && sameForm(known.page) !== sameForm(page)) {
    console.error(`${shown(folder)} already holds ${known.page}`);
    return 1;
  }
  const next = {
    page: known?.page ?? page,
    title: values.title ?? known?.title,
    author: values.author ?? known?.author,
    license: values.license ?? known?.license,
    notes: values.note ?? known?.notes ?? [],
    files: known?.files ?? [],
  };
  const missing = required.filter((field) => next[field] === undefined);
  const paths = filesIn(folder);
  if (missing.length > 0 || paths.length === 0) {
    console.error([...missing.map((field) => `--${field} is missing`), ...(paths.length === 0 ? [`no files in ${shown(folder)}`] : [])].join('\n'));
    return 1;
  }
  const added = [];
  for (const path of paths.filter((item) => !next.files.some((file) => file.path === item))) {
    const target = join(folder, path);
    added.push({ path, size: statSync(target).size, sha256: await hashOf(target), added: new Date().toISOString().slice(0, 10) });
    chmodSync(target, 0o444);
  }
  next.files = [...next.files, ...added];
  const draft = join(folder, `${recordName}.part`);
  writeFileSync(draft, `${JSON.stringify(next, undefined, 2)}\n`);
  renameSync(draft, join(folder, recordName));
  console.log(describe(folder, next));
  return 0;
};

const problemsOf = (folder) => {
  const known = readRecord(folder);
  if (known === undefined) {
    return [`${shown(folder)}: no ${recordName}`];
  }
  const lost = known.files.flatMap(({ path, size }) => {
    const target = join(folder, path);
    if (!existsSync(target)) {
      return [`${shown(target)}: recorded and not there`];
    }
    return statSync(target).size === size ? [] : [`${shown(target)}: its size has changed`];
  });
  const recorded = new Set(known.files.map((file) => file.path));
  return [
    ...required.filter((field) => typeof known[field] !== 'string').map((field) => `${shown(folder)}: no ${field}`),
    ...lost,
    ...filesIn(folder)
      .filter((path) => !recorded.has(path))
      .map((path) => `${shown(join(folder, path))}: not recorded`),
  ];
};

const check = () => {
  const folders = foldersIn(assets).flatMap(foldersIn);
  const problems = folders.flatMap(problemsOf);
  console.log([...problems, `${folders.length} sources, ${problems.length} problems`].join('\n'));
  return problems.length === 0 ? 0 : 1;
};

const commands = { find, record, check };
if (!(command in commands) || (command === 'find' && words.length === 0)) {
  console.error(usage);
  process.exit(1);
}
process.exitCode = await commands[command]();
