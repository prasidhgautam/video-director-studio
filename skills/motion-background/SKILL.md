---
name: motion-background
description: "Ambient pattern in Video Director. Use a subtle flowing pattern behind the subject."
---

# Ambient pattern

Use a subtle flowing pattern behind the subject.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Ambient pattern**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Waves
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill motion-background FILE 1
```

## Review

Choose a pattern whose contrast leaves the foreground readable. Inspect fine edges at the final bitrate and reduce motion for dense text.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
