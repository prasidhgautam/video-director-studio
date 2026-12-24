---
name: audiogram
description: "Waveform in Video Director. Select an audio asset first. Animate its measured amplitude over time."
---

# Waveform

Select an audio asset first. Animate its measured amplitude over time.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Waveform**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Voice
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill audiogram FILE 1
```

## Review

The graphic represents measured peak amplitude. Confirm the supplied track starts at the intended offset and avoid implying frequency information.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
