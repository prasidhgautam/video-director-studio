---
name: brand-motion-guidelines
description: "Motion style guide in Video Director. Enter a brand name and an optional hex accent. Save the type, pace, clear space and colour rules."
---

# Motion style guide

Enter a brand name and an optional hex accent. Save the type, pace, clear space and colour rules.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Motion style guide**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Studio
#c2f67b
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill brand-motion-guidelines FILE 1
```

## Review

Compare a fast and a slow sample at phone size. Record approved hex colours, entry speed and safe margins. Confirm the font is available on the render machine.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
