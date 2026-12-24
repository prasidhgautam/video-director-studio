---
name: ad-creative-video
description: "Ad variants in Video Director. Enter claim, substantiation and action. The exported plan includes two hook orders."
---

# Ad variants

Enter claim, substantiation and action. The exported plan includes two hook orders.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Ad variants**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
A simpler start
Watch the demo
Try it today
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill ad-creative-video FILE 1
```

## Review

Compare the two hook orders with the same source offer. Keep a substantiated claim next to its evidence. Save different versions before testing variants.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
