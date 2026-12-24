---
name: animated-infographic
description: "Percent reveal in Video Director. Enter a percentage and a label on separate lines."
---

# Percent reveal

Enter a percentage and a label on separate lines.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Percent reveal**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
68
Completed
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill animated-infographic FILE 1
```

## Review

Use a percentage between zero and one hundred. Include the denominator, population and date in the explanatory label or adjacent scene.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
