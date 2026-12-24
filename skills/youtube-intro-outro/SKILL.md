---
name: youtube-intro-outro
description: "Channel bookends in Video Director. Enter a channel name and closing invitation."
---

# Channel bookends

Enter a channel name and closing invitation.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Channel bookends**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Field Notes
See the next episode
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill youtube-intro-outro FILE 1
```

## Review

Use two lines for channel and closing prompt. Keep the introductory mark short and reserve enough hold time for the final action.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
