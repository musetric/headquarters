# Experiments

How research and training are run. What the environment allows is in
[resources.md](resources.md).

- **Nothing is tried a third time without a new reason.** Before proposing a
  speed or quality idea, search the epic's list of what was tried, the
  issues and the pull requests (`gh issue list --search`,
  `gh pr list --search`). An idea that already failed is proposed again only
  with what has changed since, named.
- **The task sets the goal, the agent sizes the runs.** How long a training
  lasts, how many runs it takes and on what data, the agent chooses from the
  goal and from what the hardware at hand allows, without asking. A size that
  the task states is kept, and a bigger one is proposed in words. Permission
  is needed only for
  [paid or quota-limited compute](resources.md#use-what-is-there-in-proportion).
- **A spent limit is not a finished task.** Hours or a number of runs bound
  the work; the task is done when its goal is reached. A short trial, a timing
  or a plan of the next stage is a step towards it. An agent that meets a
  limit before the goal says that the task is not done, and gives the best
  result so far, what was tried and what it needs to go on.
- **A long run starts only after its load is proven efficient** on the
  hardware it will use: utilization and power near what the hardware can
  sustain, the time per step explained. Short configurations are benchmarked
  first; a run that underloads its hardware is stopped and fixed.
- **A training saves its weights every few minutes**, and a separate process
  scores them, so a run stopped or starved of memory between two evaluations
  loses nothing.
- **A recipe stops at its plateau.** Once the learning rate has reached its
  minimum and two consecutive snapshots score the same against true
  references, more hours go into another recipe or another shape, not into
  the same one.
- **Small models test ideas at equal compute.** An idea tried on small models
  is compared at the same compute budget, not the same number of steps, on two
  or three sizes; an advantage on every size likely holds at the full one.
  The loss, the augmentations, the mix of data and the layout carry over
  well; the best learning rate, which depends on the width, and anything
  decided by capacity do not.
- **Listening verdicts are data.** Whenever the owner or another listener
  describes what is heard, record it at once and in full: the verbatim text
  and its fields (is there a voice, what leaks, who is better, the class), as
  labels for the dataset.
- **Experiments live outside the repositories**, in a folder of the
  workspace root that no repository tracks, as
  [resources.md](resources.md#where-the-work-writes) says: their data, runs
  and models never go into a repository, `musetric/lab` included, which
  keeps only the code an experiment turns into. Every track or model an
  experiment uses has its licence and source recorded, a downloaded one in
  `assets/`; training uses only openly licensed material.
- **A data file the work must keep lives on the tracker.** A repository holds
  only code, so a list that has to outlive a run, such as the tracks taken out
  of the data for good, is attached to the work's issue as a file, following
  [public-texts.md](public-texts.md#material). A command takes such a file as
  a path, and its readme links to the issue.
- **A study that will be repeated becomes a tool.** Once a measurement or an
  analysis is run a second time, it is built as a command of a maintained
  tool in a repository, such as a subcommand of `musetric/lab` or a script of
  a package of `musetric/musetric`, with its flags in its help; scripts in the
  experiments folder stay one-off, and nothing is built on top of them.
