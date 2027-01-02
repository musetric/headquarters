# Environment and resources

An agent works on whatever environment it has right now: a laptop, a
workstation, a server, a cloud machine, with or without phones attached.
None of it is assumed; every task starts from what is actually there, and
every resource is shared with other people and agents.

## Know the environment

- **Find out before the task, do not assume.** What the machine has: the
  system, the GPUs and their memory, the RAM and the disk, the devices
  attached (phones, tablets), the accounts and the quotas. A document, a
  memory or a previous session describes a past state; hardware is replaced,
  devices are unplugged, quotas run out.
- **Match the task's requirements to the environment at once.** The
  requirements come from the task or its procedure: a check on Android and on
  an iPhone, a GPU of a given class for a training, a quota for a cloud run.
  When something required is missing, say so before starting, name what can
  be done with what is there, and wait. A laptop GPU is enough to build the
  product and work on its interface; it is not enough to train a speech
  model, and a task that needs that stops at the first check, not after hours
  of runs that cannot succeed.

## Use what is there, in proportion

- **Scale the work to the resources.** A small model on a large GPU may run
  with large batches and several runs at once; a small GPU runs one model at
  a time. Either way the run stays inside a budget measured in its first
  minutes: memory, clocks, temperature and throttling are watched while it
  runs, and the run shrinks or stops before it overflows memory or throttles
  the device.
- **Nothing runs on an integrated GPU** of a machine that has a discrete
  one: no test, bench, measurement or model. It shares the system's memory,
  it is several times slower, and it miscompiles now and then
  ([platforms.md](../environment/platforms.md)), so a run there proves
  nothing about the GPU the work was given. The GPU a run came up on is
  checked before it computes, as [devices.md](../environment/devices.md#desktop)
  says for a browser engine, and a run that came up on the integrated one is
  stopped.
- **Memory is the first thing to watch** on the machine where the work runs:
  the RAM, the GPU memory, and on a phone the memory of the page's process.
  Measure a task's peak in its first minutes, keep room for the system and for
  the work of others, and shrink a run before it reaches the limit, not after
  it fails.
- **A shortfall of GPU memory must fail, not slow down.** Some drivers move
  what does not fit into shared system memory without a word, and the run
  goes on many times slower. Set the driver to fail instead, and treat a
  sudden slowdown as a memory problem until it is shown to be something else.
- **A phone runs one model inference at a time.** Mobile GPUs lose the device
  under two; this changes only if the product itself requires it.
- **Free disk is what `df` says.** On a Mac a copied file may be a clone that
  takes no room, and `du` counts every clone whole: folders of 107 GiB by `du`
  once gave back 27. A clean-up is reported by what `df` shows before and
  after.
- **A measured device runs nothing else.** Timing runs of an old and a new
  variant alternate in one session (A-B-A-B), so background load hits both.
  A measurement's protocol, its time budget included, is in the issue that
  defines it.
- **Paid or quota-limited compute** (rented machines, cloud notebooks) is used
  only when the task or the person directing the work allows that run; a
  permission does not carry over to the next run.

## Share with others

- **Never assume a resource is free.** Check right before using it and keep
  checking: an idle GPU or phone may be the gap between two runs of another
  agent, and the start of a run does not prove the next minute is free.
- **A busy resource is normal.** Someone else is using it. Never stop, kill or
  preempt a process this agent did not start. When the resources are not
  enough or are taken, return to the person directing the work with what
  occupies them, and wait.
- **A device in use carries a sign.** Before a run takes a phone, or a
  computer's sound, window or whole CPU, it makes the folder
  `tmp/device-busy/<device>` in the workspace root, with a file that says who
  took it, for what, since when and for how long. Only one run can make the
  folder, so the sign is the lock as well: whoever finds it waits, and whoever
  made it removes it, also when the run breaks off. A phone is measured
  through a computer, so a build there first looks for the phone's sign.
- **A shared environment is not rebuilt under its users.** A virtual
  environment, a cache or a build folder that another session runs from is
  part of its work, like its processes: a command that may rebuild or sync it
  waits until nothing runs from it, and a one-off script runs in an
  environment of its own. A sync of lab's `.venv` once removed the packages of
  a review server running from it.
- **Do not hold more than the task needs, or longer.** One GPU must not block
  every other agent: release models and memory as soon as a run ends, keep
  runs bounded, and do not keep a device occupied while idle. A run that
  starves others or throttles the device is as much a failure as one that
  crashes.
- **Every step of a run on a shared device has a limit**, set before the run
  at about twice the step's usual length, and so has the whole session,
  installs included; a measurement's is in
  [tracker.md](tracker.md#measurements). At the limit the script ends the step
  with all the processes it started, closes the app it drove and stops the
  session, so that a step that waits for a dialog or a lost connection does
  not hold the device for hours. Whoever starts a session follows it to its
  end. A run that a person drives by hand has no such limit: it ends at their
  word.
- **Confirm the end, do not guess it.** The next run starts after the previous
  one's completion is confirmed by its notification or its output; a process
  list is no proof, since launchers run the model in a child process. A long
  run confirms which execution provider actually came up, because a silent
  fallback to the CPU changes the whole memory picture.
- **A process is ended only by its pid**, read from the process list just
  before, with its command checked as one this agent started. A pattern hits
  more than meant: a wrapper's command line carries the whole command of the
  task, and the `pkill` of macOS takes every argument after the first pattern
  as another pattern, so a trailing `-P 1` once ended every process of the
  owner whose command line held a `1`, his browser's among them.
- **A stopped task may leave its processes running.** After a background
  task is stopped, interrupted or refused while it drives a device or plays
  sound, list the exact leaf processes it started and end those.

## Where the work writes

- **What the work writes on a machine stays in the workspace.** Every file a
  task creates or changes lives under the workspace root, the folder the
  repositories are cloned into: in a repository when it belongs there, and
  otherwise in a folder of its own in the workspace root that no repository
  tracks, such as `tmp/<work>/`. That covers drafts, plans, notes and
  journals, experiment data, labels and runs, and the scripts and logs of a
  run. Nothing of the work goes to the root of a
  drive, the home folder or another place of the machine, where nobody looks
  for it. A session's own scratch space dies with the session, so what the
  work will need again goes into the workspace.
- **Musetric repositories on Hugging Face** live under `models/` and
  [`datasets/`](datasets.md). The lab holds the tools for both.
- **External downloads go to `assets/`, once for every task.** A track, its
  stems, its lyrics, an external dataset or another downloaded file lies
  in `assets/` of the workspace root, one folder for each page it comes from,
  and never in a task's own folder. [assets.mjs](../scripts/assets.mjs) finds
  it there and says where a new one goes:
  - before a download, `node headquarters/scripts/assets.mjs find` with the
    page's URL, and with words of the title, since another task may have taken
    the same song from another site; what is there is used, not fetched again;
  - a new file is downloaded into the folder that `find` names, under a name
    that ends in `.part` until it is whole;
  - `assets.mjs record` writes its `source.json`: the page, the title, the
    author, the license as the page states it, and in the notes whatever else
    the next task must know, such as the attribution the author asks for or a
    use the author forbids. A page that states no license is recorded as such.

  A record says what the license is, not that a use is allowed: each task
  checks its own use against it. The files stay as they were downloaded, and
  `record` makes them read-only: a task cuts, converts and labels in its own
  folder and names the file in `assets/` as its source. Nothing is deleted
  there without the owner, since other tasks lean on it. What a person gives
  from their own collection never goes there.
- **Another project's repository goes to `deps/`.** A repository of another
  project, such as a dependency, a tool or the reference code of a model,
  cloned to read, run or understand it, lives in
  `deps/<owner>/<repository>` of the workspace root, the path of its URL, and
  nowhere else: not in `tmp/`, not in a task's folder. Before cloning, look
  there; a clone that exists is updated with `git pull` and used, so one
  project is downloaded once. Its own checkout stays a clean clone of its
  project, with no changes or commits of ours, so the next task can use it as
  it is; a change made for a test or a research goes to a worktree of the
  clone in the work's folder ([code.md](code.md) says when a patch may enter
  a repository). `deps/` shows at a glance which other projects the work
  leans on.
- **The environment is not the work.** Toolchains and runtimes such as
  Python, uv, Node.js and pnpm, package caches such as those of npm and pip,
  drivers, and the settings of the system and of the agents live wherever the
  machine's setup puts them; headquarters does not regulate them.
- **The rule is about files, not about where work happens.** A tool or a
  service is used the way it is meant to be: a design in Claude Design, a run
  on a rented machine, a model on Hugging Face and an issue on GitHub stay
  where they belong, and a tool's own cache or temporary files are the tool's
  business. Only when the work itself writes a file to the machine does that
  file go into the workspace.

## Data on the devices

- **A probe never writes into a user's data.** A probe that records on a
  device records into a temporary recording and removes it afterwards; before
  touching the storage, it lists what is there, so that a slip can be undone.
- **What a person recorded is deleted only at their word.** No stand, script
  or clean-up removes a person's take when it ends or reaches a limit; it
  moves the take into the run's folder. A stand once ended a check by hand in
  the middle and deleted the takes that showed the fault.
- **Timings that depend on a device's audio path are taken only after the
  app's calibration on that setup**; an uncalibrated delay means nothing. A
  session that compares builds calibrates before its first run, or reads the
  delay each run played with: the app keeps a calibration for the runs after
  it, so a run before it differs from them by the delay alone, as the distance
  the cursor goes after Stop did
  ([musetric/musetric#1493](https://github.com/musetric/musetric/issues/1493#issuecomment-7318748733)).
