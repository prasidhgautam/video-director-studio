---
name: short-form-video
description: "Short reel in Video Director. Write an opening question, payoff and close on separate lines."
---

# Short reel

Write an opening question, payoff and close on separate lines.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Short reel**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
What changed?
Three small details
See for yourself
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill short-form-video FILE 1
```

## Review

Put the promise in the opening beat and show evidence before the call to action. Test without sound and trim pauses without changing meaning.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
