---
name: after-effects
description: "Composition handoff in Video Director. Enter a title. Export JSX with timed layers, or render the scene locally."
---

# Composition handoff

Enter a title. Export JSX with timed layers, or render the scene locally.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Composition handoff**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Opening title
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill after-effects FILE 1
```

## Review

Inspect generated JSX in a text editor. It creates a title and opacity keyframes. Test in a disposable composition if an authorized host is available.

The JSX file requires After Effects to execute. Canvas preview and MP4 stay local.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
