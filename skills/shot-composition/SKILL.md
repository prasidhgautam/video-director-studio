---
name: shot-composition
description: "Composition in Video Director. Enter the vertical subject centre as a percent. Move captions away from the subject."
---

# Composition

Enter the vertical subject centre as a percent. Move captions away from the subject.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Composition**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
65
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill shot-composition FILE 1
```

## Review

Estimate subject centre from the top of the frame. Inspect the widest and closest shots for face overlap. Adjust caption height manually when the subject crosses the midpoint.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
