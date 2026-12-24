---
name: soundtrack
description: "Cue sheet in Video Director. Assign cleared audio in Project media. Export source, placement, level and trim decisions."
---

# Cue sheet

Assign cleared audio in Project media. Export source, placement, level and trim decisions.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Cue sheet**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Music rights confirmed separately
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill soundtrack FILE 1
```

## Review

Use cleared recordings only. Confirm cue in, cue out, offset and level against the timeline. Leave unassigned intervals silent apart from source dialogue.

Works only with supplied audio. No music generation.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
