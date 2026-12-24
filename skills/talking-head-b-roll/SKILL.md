---
name: talking-head-b-roll
description: "Dialogue cutaways in Video Director. Import cutaway videos first. Enter cue words, one per line. Align inserts to matching local transcript words."
---

# Dialogue cutaways

Import cutaway videos first. Enter cue words, one per line. Align inserts to matching local transcript words.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Dialogue cutaways**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
flight
ridge
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill talking-head-b-roll FILE 1
```

## Review

Inspect transcript matches and remove false positives. An unmatched phrase produces a full-interval insert. Check the underlying speech remains continuous.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
