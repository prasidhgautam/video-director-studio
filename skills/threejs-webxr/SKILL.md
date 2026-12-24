---
name: threejs-webxr
description: "Immersive preview in Video Director. Check browser VR support and enter the scene on supported hardware."
---

# Immersive preview

Check browser VR support and enter the scene on supported hardware.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Immersive preview**. Open 3D lab from the workbench. Use the shared lab for preview and exchange.

Example input

```text
View in VR
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill threejs-webxr FILE 1
```

## Review

Start in Orbit and use Enter VR on a supported browser. Confirm a clear physical area and exit through the headset controls. Keep a desktop alternative.

Requires a compatible XR browser and headset.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
