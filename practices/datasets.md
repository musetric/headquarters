# Datasets

The [lab](https://github.com/musetric/lab) holds the code for preparing,
annotating and checking data alongside the audio algorithms, model training
and export. Dataset tools can run independently of the training environment.

Each Musetric dataset on Hugging Face has its own repository under
`datasets/<name>/`, listed in [workspace.json](../workspace.json) with the
`datasets` profile. The repository holds the source recordings with their
credits, our annotations, the parameters of our processing and a description
of how to use them. It holds no sound that we cleaned: the lab holds the
algorithms that take out noise or sound from headphones, so that each cleaned
track can be made again and improved. Stems prepared from the sources, laid on
one time axis, set in level or summed, may stand beside them. A prepared stem
that also holds sound we computed, such as a fitted filter or a share of a
reverb, is listed as such in the dataset with the recipe that makes it. Keep
the original external downloads in
[assets](resources.md#where-the-work-writes).

Use a stable recording identifier across file moves, stems and annotations.
Record which inputs, parameters and lab commit make each processed track.
Keep a person's judgement, an agent's look and a program's measurement
apart, each named as what it is. Mark the recordings kept for testing in the
dataset itself and not on the tracker, where [experiments.md](experiments.md)
keeps the lists of other work; a recording nobody has decided on does not
teach. Experiments pin the dataset revision and selection alongside the lab
commit and training settings.

The [material rules](public-texts.md#material) apply from the first public
revision, including development datasets. A recording teaches or is published
only when it can be shown that its author, or someone acting for the author,
gave it an open license, such as CC0 or CC BY, and that the terms of the site
it came from allow the use. Read those terms and `robots.txt` before the
first request, and do not get around a site that refuses programs. Read the
license file and the author's own page beside the record: the narrower word
wins, so a ban on training, data mining or use by AI keeps out the recording
and everything made from it. An author who asks to be taken out is in no
training that starts after that. Include the required credits. Keep private
review notes and caches out of the release.

For an [authorized publication](git.md#pull-requests) to a Hugging Face
dataset, commit in the worktree and push the checked commit directly to
`main` without a pull request. Use a fast-forward push to preserve other
contributors' updates. If the branch has advanced, check the new revision
before retrying. Verify the published file contents against the release
manifest. A large file pointer alone does not establish that the audio can
be retrieved.
