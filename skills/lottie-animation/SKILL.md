---
name: lottie-animation
description: "Vector animation in Video Director. Download a local Lottie JSON reveal and preview its shape motion."
---

# Vector animation

Download a local Lottie JSON reveal and preview its shape motion.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Vector animation**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Mark
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill lottie-animation FILE 1
```

## Review

Inspect the exported JSON frame rate, layer bounds and opacity keyframes. Test in the intended Lottie player before delivery.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
