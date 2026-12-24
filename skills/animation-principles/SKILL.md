---
name: animation-principles
description: "Anticipation and settle in Video Director. Compare the overshoot and recovery of a moving marker. Set bounce strength from 1 to 10."
---

# Anticipation and settle

Compare the overshoot and recovery of a moving marker. Set bounce strength from 1 to 10.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Anticipation and settle**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
6
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill animation-principles FILE 1
```

## Review

Compare the peak bounce to the final rest position. Reduce the strength if the overshoot obscures a label or suggests the wrong physical weight.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
