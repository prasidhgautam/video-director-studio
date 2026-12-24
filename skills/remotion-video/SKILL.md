---
name: remotion-video
description: "Frame sequence in Video Director. Enter a title. Export a deterministic frame manifest with composition and timing metadata."
---

# Frame sequence

Enter a title. Export a deterministic frame manifest with composition and timing metadata.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Frame sequence**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
The first frame
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill remotion-video FILE 1
```

## Review

Check frame counts against duration at the project rate. The frame manifest describes source timing and effects. Use Studio for the actual render.

Local Canvas renderer replaces Remotion. No React composition import.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
