---
name: motion-art-direction
description: "Visual direction in Video Director. Enter subject and mood on separate lines. Choose warm, cool or neutral."
---

# Visual direction

Enter subject and mood on separate lines. Choose warm, cool or neutral.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Visual direction**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Morning flight
warm
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill motion-art-direction FILE 1
```

## Review

Choose a visual focus for every shot. Use the same colour treatment across matching camera angles and review bright whites and skin tones before approval.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
