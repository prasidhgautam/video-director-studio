---
name: style-sampling
description: "Style sampler in Video Director. Sample the reference palette and motion estimate. Pick the strongest contrast against dark graphite."
---

# Style sampler

Sample the reference palette and motion estimate. Pick the strongest contrast against dark graphite.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Style sampler**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
A new perspective
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill style-sampling FILE 1
```

## Review

Compare the brightest sampled accent to both dark and light source frames. The movement estimate is approximate. Replace a distracting camera move with a fixed crop.

Uses measured characteristics and original designs.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
