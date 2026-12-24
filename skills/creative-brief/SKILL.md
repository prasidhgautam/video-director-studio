---
name: creative-brief
description: "Creative brief in Video Director. Enter audience, problem, takeaway and action on separate lines. Record the goal before choosing a treatment."
---

# Creative brief

Enter audience, problem, takeaway and action on separate lines. Record the goal before choosing a treatment.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Creative brief**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
New customers
Setup feels slow
Show the first result
Try the demo
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill creative-brief FILE 1
```

## Review

Separate the audience from the buyer. State one measurable response, one delivery channel and who can approve the final cut. Mark unanswered fields as open.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
