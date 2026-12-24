---
name: svg-animation
description: "Path draw in Video Director. Export an animated SVG path using the scene accent."
---

# Path draw

Export an animated SVG path using the scene accent.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Path draw**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Line
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill svg-animation FILE 1
```

## Review

Use the downloaded path in a compatible SVG viewer. Confirm line direction and final stroke coverage. Rasterize if the target drops SVG animation.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
