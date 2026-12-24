---
name: launch-video
description: "Launch sequence in Video Director. Introduce a problem, reveal the product and close with availability."
---

# Launch sequence

Introduce a problem, reveal the product and close with availability.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Launch sequence**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
A blank timeline
Meet Studio
Available now
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill launch-video FILE 1
```

## Review

Time the name reveal after the problem. Inspect the logo and availability line at the smallest target size.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
