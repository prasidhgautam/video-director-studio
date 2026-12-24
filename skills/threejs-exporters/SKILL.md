---
name: threejs-exporters
description: "3D exchange in Video Director. Download the current lab object as GLB, STL, OBJ or USDZ. Check scale on import."
---

# 3D exchange

Download the current lab object as GLB, STL, OBJ or USDZ. Check scale on import.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **3D exchange**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
Model
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-exporters FILE 1
```

## Review

Export the orbit model and reimport the GLB to compare geometry. STL and OBJ exports are intended primarily for geometry. Check transforms and units separately.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
