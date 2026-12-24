---
name: 60fps-animation
description: "High frame rate in Video Director. Export at 60 fps. Compare lab frame time to the 16.67 ms target."
---

# High frame rate

Export at 60 fps. Compare lab frame time to the 16.67 ms target.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **High frame rate**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
60
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill 60fps-animation FILE 1
```

## Review

Check the rights report for the rate and probe the MP4. A 60 fps encode repeats lower-rate source frames. Inspect custom animation at native playback speed.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
