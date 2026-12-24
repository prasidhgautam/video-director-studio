---
name: hop-studio-motion
description: "Motion cards in Video Director. Enter one step per line. Use the variation selector for eight original treatments."
---

# Motion cards

Enter one step per line. Use the variation selector for eight original treatments.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Motion cards**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Collect
Arrange
Review
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill hop-studio-motion FILE 1
```

## Review

Choose among the eight local designs. Apply one step per line to a six-second interval. Review the shortest step for legibility.

Independent designs. No Hop source files or service.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
