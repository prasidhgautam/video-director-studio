---
name: micro-interaction
description: "Press feedback in Video Director. Enter button copy. Export a keyboard-accessible interactive HTML button."
---

# Press feedback

Enter button copy. Export a keyboard-accessible interactive HTML button.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Press feedback**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Continue
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill micro-interaction FILE 1
```

## Review

Test hover, press, focus and activation with a keyboard. Verify the pressed indicator stays visible with motion disabled.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
