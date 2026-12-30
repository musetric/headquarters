# Datasets

The [lab](https://github.com/musetric/lab) holds the code for preparing,
annotating and checking data alongside the audio algorithms, model training
and export. Dataset tools can run independently of the training environment.

Each Musetric dataset on Hugging Face has its own repository under
`datasets/<name>/`, listed in [workspace.json](../workspace.json) with the
`datasets` profile. The repository holds the data, their sources and credits,
annotations and a description of how to use them. Keep the original external
downloads in [assets](resources.md#where-the-work-writes).

Use a stable recording identifier across file moves, stems and annotations.
Record which inputs and processing produced each derived track. Keep
measurements distinct from human decisions. Experiments pin the dataset
revision and selection alongside the lab commit and training settings.

The [material rules](public-texts.md#material) apply from the first public
revision, including development datasets. Check permissions for each source
and include the required credits. Keep private review notes and caches out
of the release.

For an [authorized publication](git.md#pull-requests) to a Hugging Face
dataset, commit in the worktree and push the checked commit directly to
`main` without a pull request. Use a fast-forward push to preserve other
contributors' updates. If the branch has advanced, check the new revision
before retrying. Verify the published file contents against the release
manifest. A large file pointer alone does not establish that the audio can
be retrieved.
