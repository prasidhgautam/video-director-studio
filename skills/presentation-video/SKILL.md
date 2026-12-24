---
name: presentation-video
description: "Timed presentation in Video Director. Use one heading per line. Insert speaker notes after a vertical bar."
---

# Timed presentation

Use one heading per line. Insert speaker notes after a vertical bar.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Timed presentation**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Context | Set the scene
Result | Explain the change
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill presentation-video FILE 1
```

## Review

Use the vertical bar to separate a heading from private notes. Inspect all headings and confirm private notes are absent from the rendered picture.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
