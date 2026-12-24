---
name: repo-launch-video
description: "Release walkthrough in Video Director. Paste release notes or a README excerpt. Use the project name followed by verified features."
---

# Release walkthrough

Paste release notes or a README excerpt. Use the project name followed by verified features.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Release walkthrough**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Project name
Import media
Review cuts
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill repo-launch-video FILE 1
```

## Review

Use only verified notes from the selected release. Match each claim with a reproducible example. Remove internal paths, credentials and draft features.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
