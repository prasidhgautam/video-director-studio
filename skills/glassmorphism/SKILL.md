---
name: glassmorphism
description: "Translucent card in Video Director. Enter the card title. Check contrast against highlights."
---

# Translucent card

Enter the card title. Check contrast against highlights.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Translucent card**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Studio
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill glassmorphism FILE 1
```

## Review

Check a bright frame and a busy frame behind the translucent panel. Increase the backing contrast or shorten text if legibility suffers.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
