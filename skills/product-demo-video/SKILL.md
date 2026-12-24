---
name: product-demo-video
description: "Product walkthrough in Video Director. Enter verified actions, one per line, in demonstration order."
---

# Product walkthrough

Enter verified actions, one per line, in demonstration order.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Product walkthrough**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Choose a file
Review the preview
Save a copy
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill product-demo-video FILE 1
```

## Review

Use captures that prove each step. Match the callout to the actual control. Avoid showing private account information or unreleased features.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
