---
name: chart-animation
description: "Ranked bars in Video Director. One CSV row per item with label, starting value and ending value. All bars share a zero baseline."
---

# Ranked bars

One CSV row per item with label, starting value and ending value. All bars share a zero baseline.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Ranked bars**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Amber,10,44
Teal,24,30
Indigo,35,22
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill chart-animation FILE 1
```

## Review

Use consistent units for both endpoints. The chart supports eight nonnegative series. Check rank crossings, initial values and final values against the source.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
