---
name: testimonial-video
description: "Quote sequence in Video Director. Enter an authorized verbatim quote and speaker credit. Verify context and permission."
---

# Quote sequence

Enter an authorized verbatim quote and speaker credit. Verify context and permission.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Quote sequence**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Sample quote
Sample speaker
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill testimonial-video FILE 1
```

## Review

Keep qualifiers intact and confirm permission from the speaker. Preserve the original recording and verify the displayed name and role.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
