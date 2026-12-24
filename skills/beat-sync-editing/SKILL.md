---
name: beat-sync-editing
description: "Beat cuts in Video Director. Select a cleared audio asset. Enter minimum spacing in seconds. Use detected peaks to split without restarting the audio."
---

# Beat cuts

Select a cleared audio asset. Enter minimum spacing in seconds. Use detected peaks to split without restarting the audio.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Beat cuts**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
0.6
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill beat-sync-editing FILE 1
```

## Review

Review proposed onsets against the waveform. Increase minimum spacing to suppress double hits. Check continuity of the attached audio after splitting.

Detects attacks, which can differ from musical beats.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
