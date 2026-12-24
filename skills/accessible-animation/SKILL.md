---
name: accessible-animation
description: "Reduced motion in Video Director. Remove moving effects, zoom and transitions. Preserve legible static captions."
---

# Reduced motion

Remove moving effects, zoom and transitions. Preserve legible static captions.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Reduced motion**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Reduced motion
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill accessible-animation FILE 1
```

## Review

Use the static variant for each affected scene. This removes editor motion only. Check the original footage for flashing or rapid movement separately.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
