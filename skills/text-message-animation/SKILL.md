---
name: text-message-animation
description: "Conversation in Video Director. Enter one message per line, alternating speakers. Use fictional examples or cleared text."
---

# Conversation

Enter one message per line, alternating speakers. Use fictional examples or cleared text.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Conversation**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Ready?
Almost there
Let’s go
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill text-message-animation FILE 1
```

## Review

Review alternating speaker order. Only five messages remain visible at once. Remove private information and make fictional conversations clear to viewers.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
