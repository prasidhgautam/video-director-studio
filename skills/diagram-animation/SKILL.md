---
name: diagram-animation
description: "Process diagram in Video Director. Enter up to five node labels in order."
---

# Process diagram

Enter up to five node labels in order.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Process diagram**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Upload
Edit
Review
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill diagram-animation FILE 1
```

## Review

Use up to five nodes in dependency order. Check each link for direction and split branching logic into separate scenes.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
