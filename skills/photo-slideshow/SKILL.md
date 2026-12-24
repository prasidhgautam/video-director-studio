---
name: photo-slideshow
description: "Photo sequence in Video Director. Import cleared images first. Sequence them in library order with one caption per line."
---

# Photo sequence

Import cleared images first. Sequence them in library order with one caption per line.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Photo sequence**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Arrival
Discovery
Home
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill photo-slideshow FILE 1
```

## Review

Arrange the project image imports in display order. Each image gets equal time. Check that captions and subjects stay clear of portrait crops.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
