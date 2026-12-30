# Musetric Headquarters

The entry point to the Musetric organization: what it is, how work is done
in every repository, and how the repositories fit together. This file is a
map; the knowledge is in the pages it points to.

## Always

- The [charter](charter.md) binds every member and every agent; a task that
  conflicts with it stops and goes to the owner.
- A contradiction found in headquarters, or between it and an issue, the
  source or reality, is resolved before the task goes on.
- Before adding to headquarters, read [about.md](about.md): what belongs here
  and what goes elsewhere.
- Every piece of work reduces fragmentation: one essence lives whole in one
  place ([design](practices/design.md#one-essence-in-one-place)).

## Map

| Read | Before |
| --- | --- |
| [about.md](about.md) | adding anything to headquarters; it says why it exists and where the truth is |
| [principles.md](principles.md) | changing how the product behaves: what holds for every part of it |
| [product.md](product.md) | any work on the product: its concepts and their names, how it is built, where it runs, where it stands and where it goes |
| [player.md](player.md) | changing the cursor, playback, a gesture or any view that follows the song |
| [practices/resources.md](practices/resources.md) | any task: what the environment has, what the task needs, how to share it, where its files go |
| [practices/git.md](practices/git.md) | a branch, a commit, a push or a pull request |
| [practices/public-texts.md](practices/public-texts.md) | anything that becomes public |
| [practices/tracker.md](practices/tracker.md) | an issue, a comment on one, or a measurement for one |
| [practices/working-with-the-owner.md](practices/working-with-the-owner.md) | acting on a request |
| [practices/code.md](practices/code.md) | writing code or tests, adding or upgrading a dependency, or meeting a defect of a dependency or a tool |
| [practices/design.md](practices/design.md) | solving a problem: weighing a request, finding a concept, naming it, shaping the code |
| [practices/models.md](practices/models.md) | choosing, replacing, publishing or pinning a model, or changing what a step does around it |
| [practices/datasets.md](practices/datasets.md) | preparing, checking, using or publishing a Musetric dataset |
| [practices/evidence.md](practices/evidence.md) | claiming anything as proven |
| [practices/experiments.md](practices/experiments.md) | research or a training |
| [practices/checks.md](practices/checks.md) | adding a rule anywhere, or changing what CI checks |
| [practices/release.md](practices/release.md) | the checks of a release on the installed app |
| [practices/environments.md](practices/environments.md) | adding or changing a tool, a version or a build environment |
| [practices/agents-md.md](practices/agents-md.md) | writing an `AGENTS.md` in any repository |
| [practices/paid-work.md](practices/paid-work.md) | taking paid work: a contract, a commission, a sponsorship |
| [environment/](environment/readme.md) | work that depends on a platform or a test device |
| [onboarding/owner.md](onboarding/owner.md) | setting up a machine |

## Workspace

Every repository of the organization is cloned next to this one, in the
workspace root. The list is [workspace.json](workspace.json),
[scripts/clone.mjs](scripts/clone.mjs) clones it, and
[scripts/doctor.mjs](scripts/doctor.mjs) checks the machine against it. Each
repository has its own `AGENTS.md`; read it before changing that repository.
Musetric dataset repositories go under `datasets/` beside `models/`.
Tracks, lyrics, external datasets and other downloads go to
`assets/` of the workspace root, where every task looks before it downloads,
and repositories of other projects that it clones to `deps/`, as
[resources.md](practices/resources.md#where-the-work-writes) says; the
worktrees of work in progress go to `worktrees/`, as
[git.md](practices/git.md) says.

Sessions start in the workspace root: only there does the agents'
configuration of [agents](agents) apply, which `clone.mjs` puts into the root
as [agents/layout.json](agents/layout.json) lays out, for Claude Code, Codex
and OpenCode. Its skills `finish` and `learn` close a task and keep what it taught.

## Rules for this repository

- It is public: no secrets, and nothing that
  [public-texts.md](practices/public-texts.md) keeps out.
- Scripts follow the code style of musetric's `AGENTS.md`.
- A version a repository pins is read from it, never copied here.

Before finishing, run `npm run check` after `npm ci`, the check CI runs on
every pull request: English letters only, links, comments and the dependencies
of `package.json` through `@musetric/checks`, then file names, `workspace.json`
and the scripts through `scripts/check.mjs`.
