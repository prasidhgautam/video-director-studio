---
name: threejs-labels
description: "Object labels in Video Director. Enter a label for the tracked 3D object."
---

# Object labels

Enter a label for the tracked 3D object.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Object labels**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
Anchor
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-labels FILE 1
```

## Review

Enter a short label, open the lab and orbit around the mesh. Verify the tracked label remains inside the viewport. DOM labels are excluded from model exports.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
