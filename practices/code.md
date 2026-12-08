# Code

What applies to the code of every repository. A repository's own rules,
such as the style of its language and its scripts, stay in its `AGENTS.md`.

- **A file holds one domain**, as
  [one essence in one place](design.md#one-essence-in-one-place) asks. Files
  are domain-specific and self-contained: no catch-all files such as `types`
  or `utils`; an entity's types and functions stay together, and a broadly
  reusable sub-entity gets a domain file of its own. Several small entities
  in one file are not interleaved: each stays grouped, the more foundational
  one first.
- **An invalid value is never coerced into a valid default**, such as a
  count clamped to zero or a fallback for a required value.
- **A changed contract changes everywhere at once**, without fallbacks kept
  for compatibility.
- **A dependency is patched freely for a test or a research, and in a
  repository only when a person confirms it is needed.** To test an idea or
  to study a defect, any dependency or tool may be changed without asking: an
  edit in `node_modules` or `site-packages`, a patched built bundle, a build
  from its source with a change. Such a patch stays out of every commit. A
  patch that would land in a repository, such as `pnpm patch`,
  `patchedDependencies`, a vendored copy or our own build of a dependency,
  waits for the confirmation of the person directing the work, never of an
  agent. The request explains why the work cannot be done without the patch:
  what the patch changes, what was tried instead and why it falls short. A
  patch found on an older branch is raised the same way, not carried over.
  *Not enforced yet.*
- **A defect of a dependency or a tool is solved in our repository first.**
  A released version that already fixes it is taken; otherwise code of our
  own goes around it, and such a workaround gets an issue of technical debt,
  so that it is removed once the defect is gone. Only when neither works is a
  patch proposed, as the rule above says, or a fix contributed to the
  dependency's project, which as a text outside the organization needs its
  own yes ([public-texts.md](public-texts.md)). The clone of another project
  goes to `deps/` ([resources.md](resources.md)). *Not enforced yet.*
- **Our code builds no code from a string to run**, anywhere: in the
  product, in tests, in the drivers of measurements and in a local stand that
  never lands.
  No `eval`, no `new Function`, no timer given a string. A tool that drives a
  page sends it data and calls by name the functions that a measure build
  carries; the only text it has run there is the fixed one that reaches them,
  such as `globalThis.musetricMeasure` through `Runtime.evaluate`, never one
  put together from data or handed over by a test or a command
  ([musetric/musetric#1517](https://github.com/musetric/musetric/pull/1517)).
  Lint enforces it in the repositories; a local stand is held to it by its
  author.
- **No comments in code**, in any language: what code does is said by its
  names and types, and why it is so by its pull request, its issue and the
  commit message. Only a tool directive, such as `eslint-disable` or `noqa`,
  and `@see`, `@todo` or `@fixme` in a script stay; third-party code keeps
  its own. *Enforced* by `musetric-checks comments` of `@musetric/checks`.
- **File names start in lower case** in every repository, such as
  `readme.md` and `license.md`, except the names tools look for, such as
  `AGENTS.md`, `CLAUDE.md` and `SKILL.md`. Headquarters checks it in
  `scripts/check.mjs`; *not enforced yet* in the other repositories.
- **A test in a repository guards a huge risk or a very hard implementation,
  and nothing else**: a complex algorithm, such as the FFT, the spectrogram or
  a step of signal processing; a part whose error loses or corrupts the user's
  data, such as a migration of stored data; or a very hard domain, such as a
  data race between the audio thread and the page. There is no test of a lint
  rule, of a simple function, of the glue between modules, of how an interface
  is wired, or of what the type system already guarantees. A check an agent
  writes to see its own change work stays outside the repository and is never
  committed: such tests do not make the product stable, and every line of
  them is code to keep.
- **A mock does not test the boundary it replaces.** Where the code depends
  on how a library constructs or owns an object, the test uses the real
  library: a mock that returned its argument once hid a `Tensor` created
  without `new`.
- **A test that fakes timers fakes their clearing too.** Faking `setInterval`
  without `clearInterval` keeps running every interval the code replaced, so
  the test runs a program the page never runs: the output clock's tests read
  their fake context 70 times a second after six Plays, where the page reads
  it 10 times
  ([musetric/musetric#1505](https://github.com/musetric/musetric/pull/1505)).
- **A check of what the user sees or hears acts as the user.** A test or a
  measurement of the interface drives the running app the way a person does:
  a tap, a drag, a flick, a key or a media button goes in as an input event to
  the real view, and the check reads what that view draws and what the output
  plays. A call into the engine in place of the gesture, or a mocked view,
  proves only what lies below the gesture: `measure:cursor` once kept every
  number of the cursor right while the spectrogram, dragged during playback,
  stopped following the finger
  ([musetric/musetric#1414](https://github.com/musetric/musetric/issues/1414)).
