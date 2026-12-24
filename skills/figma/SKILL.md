---
name: figma
description: "Design frames in Video Director. Attach an exported PNG, SVG or PDF page as project artwork. Enter design tokens as JSON."
---

# Design frames

Attach an exported PNG, SVG or PDF page as project artwork. Enter design tokens as JSON.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Design frames**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
{"accent":"#ffda70","font":"Georgia","speed":1}
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill figma FILE 1
```

## Review

Flatten external effects before exporting. Check the first PDF page or the rasterized SVG against the design at final size. Only the supported local fonts and speed values are accepted.

Imports local exports and tokens. No Figma account, component sync or remote import.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
