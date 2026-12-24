---
name: caption-animation
description: "Timed emphasis in Video Director. Enter a spoken line. Animate individual words between caption in and out."
---

# Timed emphasis

Enter a spoken line. Animate individual words between caption in and out.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Timed emphasis**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Make every word count
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill caption-animation FILE 1
```

## Review

Word highlights divide the caption window evenly. Split cues manually around unusually long pauses and align names and numbers by ear.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
