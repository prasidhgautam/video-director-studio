---
name: whiteboard-animation
description: "Draw-on board in Video Director. Enter one point per line. Reveal lines and annotations in order."
---

# Draw-on board

Enter one point per line. Reveal lines and annotations in order.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Draw-on board**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Observe
Compare
Decide
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill whiteboard-animation FILE 1
```

## Review

Use up to five short points and allocate time for each underline. Check that the final board is visible before the next cut.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
