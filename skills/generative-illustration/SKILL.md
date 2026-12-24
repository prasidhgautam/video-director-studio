---
name: generative-illustration
description: "Procedural landscape in Video Director. Enter an integer seed to redraw an animated landscape."
---

# Procedural landscape

Enter an integer seed to redraw an animated landscape.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Procedural landscape**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
27
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill generative-illustration FILE 1
```

## Review

Record the seed alongside the brief for reproducibility. Verify that artwork does not cover product details and that the horizon stays stable.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
