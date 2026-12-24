---
name: threejs-audio
description: "Spatial audio in Video Director. In the 3D lab, select an authorized sound file to attach to the orbiting object."
---

# Spatial audio

In the 3D lab, select an authorized sound file to attach to the orbiting object.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Spatial audio**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
Near field
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-audio FILE 1
```

## Review

Choose an authorized audio file and start playback by gesture. Orbit the source, compare left and right and stop playback. Captured cutaways are muted.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
