# Setting up the owner's machine

For the owner of the organization: an admin of `musetric` on GitHub and on
Hugging Face. At the end, the machine builds, runs and changes every
repository of the chosen profiles, and `doctor.mjs` reports no failures.

A coding agent on the machine runs this procedure. This file says what must
be true, not how to install it: the agent knows the machine's system and
package manager and picks the way. It stops for the steps marked **Owner**,
the ones that need the owner's account or hands. Every step can be run again;
check first, skip what is already done.

The toolchain of each repository is described in that repository. This file
never repeats a version a repository pins.

## Start

The owner needs git and a signed-in coding agent. In an empty folder, the
workspace root, the owner sends the agent:

> Set up this machine for Musetric: clone
> https://github.com/musetric/headquarters.git into this folder and follow
> headquarters/onboarding/owner.md.

Cloning needs no sign-in: every repository of the organization is public.

## 1. Agree on the plan

Ask the owner, and repeat the answers in the final report:

- the profiles of [workspace.json](../workspace.json). Use `core` for the
  GitHub repositories, including lab. Add `lab` to run the models on an
  NVIDIA GPU, `android` to build for phones, `models` for model repositories
  and `datasets` for dataset repositories on Hugging Face. Both Hub profiles
  leave large files as pointers until explicitly fetched.
- the workspace root: the folder the agent was started in, unless the owner
  names another.

## 2. What the machine needs

| Requirement | Profile | Version and details |
| --- | --- | --- |
| GitHub CLI | core | |
| git with long paths | core | on Windows, `git config --global core.longpaths true`: the `node_modules` of a worktree under `worktrees/` passes Windows' limit of 260 characters, and without it `git worktree remove` fails with `Filename too long` and leaves the folder behind |
| Node and pnpm | core | Node from musetric's `.node-version`, pnpm from `packageManager` through corepack; Node 25 and later ship without corepack, which is installed at the version musetric's `.github/actions/setupPnpm` installs |
| Rust through rustup | core | each package's `rust-toolchain.toml` installs its toolchain on the first `cargo` command |
| C and C++ build tools | core | Rust links with them, and crates of the server compile their C code with them |
| Chrome, Edge or Chromium | core | the server runs the models in it; musetric's readme |
| jscpd, editorconfig-checker and osv-scanner | core | standalone binaries on `PATH`, at the versions musetric's `.github/actions/baseQuality` installs |
| cargo-about | core | standalone binary on `PATH`, at the version musetric's `.github/actions/rustQuality` installs; it writes the notices of the crates |
| cargo-nextest | core | standalone binary on `PATH`, at the version musetric's `.github/actions/rustQuality` installs; `pnpm check:rust` runs the Rust tests with it |
| uv | lab | the version `required-version` pins in lab's `pyproject.toml`; uv brings the Python `requires-python` pins |
| NVIDIA GPU with its driver | lab | **Owner** installs the driver if it is missing |
| Android SDK, NDK, JDK 21 | android | `musetric/packages/app/readme.md` § Toolchain; **Owner** installs the SDK and the NDK if the agent cannot |
| git LFS | models, datasets | |

## 3. Clone the workspace

`node headquarters/scripts/clone.mjs --profiles <profiles>` clones every
repository of the profiles next to `headquarters` and writes the root's
`AGENTS.md`, which points every agent started in the root to
[AGENTS.md](../AGENTS.md) of this repository, and the agents' configuration
that [agents/layout.json](../agents/layout.json) lays out: a copy of the
configuration files of Claude Code, Codex and OpenCode, and a link to each
skill of [agents/skills](../agents/skills) in the skills folder of each.
Agents are started in the root. Codex loads the root's configuration only
when the root and its session-start hook are trusted: **Owner** accepts the
trust prompt at the first start in the root and trusts the hook with
`/hooks`, again after every change of `agents/codex/hooks.json`. Model repositories are cloned
without their LFS files: publishing a revision needs only the pointers.

## 4. Each repository's own setup

Follow the development section of each cloned repository's readme, with the
package manager its lockfile belongs to.

## 5. Check

1. `node headquarters/scripts/doctor.mjs --profiles <profiles>` reports no
   failures.
2. `musetric`: `pnpm check:ts`, and `cargo build --locked --bin musetric-server`
   in `packages/server`.
3. `landing`: `npm run build:project`.
4. Profile `lab`: in `lab`,
   `uv run python -c "import torch; print(torch.cuda.is_available())"` prints
   `True`.

## 6. Report

Report to the owner per profile: what passed, what failed and why, and which
**Owner** steps are left, one line for each check that passed.

## Not covered yet

The test phones and their browsers, the measurement stands, the data of the
model experiments, iOS builds, and release signing for the stores.
