---
name: reverse-any-video
description: "Reference breakdown in Video Director. Map reference cut points to the selected source interval. Compare each shot before committing."
---

# Reference breakdown

Map reference cut points to the selected source interval. Compare each shot before committing.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Reference breakdown**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Shot
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill reverse-any-video FILE 1
```

## Review

Select an uninterrupted interval before applying. Cut times use the ratio of interval duration to reference duration. Compare every marker and manually correct fades or missed cuts.

Recovers timing and estimated movement. Does not reconstruct hidden layers or copy templates.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
