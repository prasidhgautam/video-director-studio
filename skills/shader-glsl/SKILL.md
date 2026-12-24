---
name: shader-glsl
description: "Shader field in Video Director. Export a time-driven fragment shader. Test it in the 3D lab."
---

# Shader field

Export a time-driven fragment shader. Test it in the 3D lab.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Shader field**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Field
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill shader-glsl FILE 1
```

## Review

Compare the Canvas approximation to the shader in the lab. Supply normalized UV coordinates and time in seconds when embedding the fragment shader.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
