---
name: particle-system
description: "Particle field in Video Director. Set a particle count between 1 and 250."
---

# Particle field

Set a particle count between 1 and 250.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Particle field**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
80
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill particle-system FILE 1
```

## Review

Start with a conservative particle count. Check density over titles and compare playback performance at target resolution.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
