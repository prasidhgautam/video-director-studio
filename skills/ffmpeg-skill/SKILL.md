---
name: ffmpeg-skill
description: "Media operations in Video Director. Create a source interval list for local FFmpeg assembly. For the full toolbox run ./director media --help."
---

# Media operations

Create a source interval list for local FFmpeg assembly. For the full toolbox run ./director media --help.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Media operations**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Review cut
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill ffmpeg-skill FILE 1
```

## Review

Run ./director media probe INPUT before processing. Use ./director media TOOL --help for arguments. Choose a new destination. Run ./director media check on a test export and inspect the beginning and end of each cut.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
