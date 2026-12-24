---
name: isometric-animation
description: "Isometric columns in Video Director. Enter up to six nonnegative heights separated by commas."
---

# Isometric columns

Enter up to six nonnegative heights separated by commas.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Isometric columns**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
2,5,3,7
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill isometric-animation FILE 1
```

## Review

Use a common measurement unit. Heights normalize to the largest value. Identify the units and avoid interpreting perspective as absolute scale.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
