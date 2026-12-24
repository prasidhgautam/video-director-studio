---
name: color-motion
description: "Colour contrast in Video Director. Enter two hex colours separated by a comma. Compare luminance before applying a caption accent."
---

# Colour contrast

Enter two hex colours separated by a comma. Compare luminance before applying a caption accent.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Colour contrast**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
#ffffff,#10131b
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill color-motion FILE 1
```

## Review

The first colour becomes the accent. The second is a comparison swatch. Check the lowest-contrast frame in context and add a backing panel when readability varies.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
