---
name: ascii-animation
description: "Character video in Video Director. Convert sampled image luminance into a moving character grid."
---

# Character video

Convert sampled image luminance into a moving character grid.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Character video**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
 .:-=+*#%@
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill ascii-animation FILE 1
```

## Review

Use a dark-to-light character ramp. Verify contrast on both moving and static frames. Dense full-resolution video may preview slowly.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
