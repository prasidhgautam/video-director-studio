---
name: threejs-physics
description: "Rigid body drop in Video Director. Simulate a bouncing body on a floor using a fixed Rapier time step."
---

# Rigid body drop

Simulate a bouncing body on a floor using a fixed Rapier time step.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Rigid body drop**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
Gravity
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-physics FILE 1
```

## Review

Drop the sphere twice and compare bounce height. Fixed simulation steps run independently from the display refresh. Check the contact plane.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
