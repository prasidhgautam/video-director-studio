---
name: explainer-video
description: "Explainer in Video Director. Enter a question, mechanism and example on separate lines."
---

# Explainer

Enter a question, mechanism and example on separate lines.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Explainer**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Why does it rise?
Warm air is less dense
Watch the balloon
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill explainer-video FILE 1
```

## Review

Introduce one idea before its example. Check each transition for missing causal steps. Keep unfamiliar terms visible while they are explained.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
