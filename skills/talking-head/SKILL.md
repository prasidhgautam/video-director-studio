---
name: talking-head
description: "Recorded presenter in Video Director. Use authorized presenter footage. Enter spoken lines to time alternating wide and close shots."
---

# Recorded presenter

Use authorized presenter footage. Enter spoken lines to time alternating wide and close shots.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Recorded presenter**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Welcome
Let me show you
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill talking-head FILE 1
```

## Review

Use consenting presenter footage and real audio. Adjust the equal-time draft to actual speech pauses. Check mouth visibility on close shots.

Uses real source footage. No face synthesis, voice cloning or lip generation.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
