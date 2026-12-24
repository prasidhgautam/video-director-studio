---
name: javascript-animation
description: "Canvas loop in Video Director. Enter a cycle count. Preview the deterministic orbit and export an offline canvas page."
---

# Canvas loop

Enter a cycle count. Preview the deterministic orbit and export an offline canvas page.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Canvas loop**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
3
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill javascript-animation FILE 1
```

## Review

Test the orbit at the beginning and one frame before the loop. Use integer cycle counts to preserve a continuous seam.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
