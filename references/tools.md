# Local tools

Run bash setup.sh once and ./director doctor to check the renderer. Use bash start.sh for Studio. CLI prepare uses FFmpeg and ffprobe. Add --transcribe only after running bash setup-speech.sh. The basic CLI caption pass also needs FFmpeg drawtext support. Use Studio for animated text.

Use ./director list to inspect built-in workflows. Verify the specific provider, account, model and asset rights before using an external workflow. No third-party templates are automatically imported.

## Standalone skill commands

- ./director skills — list all 73 entries.
- ./director skills motion-pricing — show required inputs and an example.
- ./director skill motion-pricing FILE 1 "8,50,20,10" estimate.json — preview a plan against a project state file and write a new output. Scene numbering starts at one. Use your own numbers.
- ./director media --help — list bundled MIT media scripts. The tools take explicit file paths. Do not pass private projects into unrelated test runs.
- ./director optimize source.glb output.glb — process self-contained GLB and retain original bytes when smaller.

For maintenance run node studio/manuals.cjs after changing the registry or review guidance. Commit the generated files alongside the handlers.
