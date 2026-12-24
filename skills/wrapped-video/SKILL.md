---
name: wrapped-video
description: "Retrospective in Video Director. Enter one verified milestone per line in chronological order."
---

# Retrospective

Enter one verified milestone per line in chronological order.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Retrospective**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
First draft
First review
Final delivery
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill wrapped-video FILE 1
```

## Review

Verify dates, units, category boundaries and denominators. A sequence of milestones does not establish a trend without comparable data.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
