---
name: countdown-video
description: "Countdown in Video Director. Enter a starting integer between 1 and 999. The countdown fills the scene."
---

# Countdown

Enter a starting integer between 1 and 999. The countdown fills the scene.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Countdown**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
10
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill countdown-video FILE 1
```

## Review

Set the scene length to the initial number for one count per second. The final interval shows one. Add a separate zero frame if required.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
