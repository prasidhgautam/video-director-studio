---
name: client-revisions
description: "Revision tracker in Video Director. Enter one requested change per line. Assign each to the selected source interval and review before closing."
---

# Revision tracker

Enter one requested change per line. Assign each to the selected source interval and review before closing.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Revision tracker**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Shorten title
Check last frame
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill client-revisions FILE 1
```

## Review

Keep the original reviewer wording and note the version and source time. Separate factual corrections from scope changes. Reopen review for every affected shot.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
