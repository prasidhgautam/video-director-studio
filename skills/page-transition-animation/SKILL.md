---
name: page-transition-animation
description: "Page switch in Video Director. Enter two headings on separate lines. Download an interactive page transition."
---

# Page switch

Enter two headings on separate lines. Download an interactive page transition.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Page switch**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Overview
Details
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill page-transition-animation FILE 1
```

## Review

Open the downloaded HTML and move forwards and backwards with the arrow keys. Keep the destination title readable throughout the transition.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
