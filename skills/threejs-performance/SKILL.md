---
name: threejs-performance
description: "Scene profiling in Video Director. Inspect draw calls, triangles, textures and measured frame duration in the lab."
---

# Scene profiling

Inspect draw calls, triangles, textures and measured frame duration in the lab.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Scene profiling**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
Profile
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-performance FILE 1
```

## Review

Compare call count, triangles and frame time on the same device and viewport. Profile again after loading a smaller model.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
