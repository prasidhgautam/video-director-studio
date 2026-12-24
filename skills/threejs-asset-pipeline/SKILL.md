---
name: threejs-asset-pipeline
description: "Optimize GLB in Video Director. Use the offline GLB tool to deduplicate and prune a self-contained model."
---

# Optimize GLB

Use the offline GLB tool to deduplicate and prune a self-contained model.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Optimize GLB**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
model.glb
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-asset-pipeline FILE 1
```

## Review

Use ./director optimize input.glb output.glb on a self-contained GLB. Check the reported byte counts and compare geometry, normals and materials after reimport.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
