---
name: video-delivery-specs
description: "Delivery check in Video Director. Enter target width, height and frame rate. Compare your output and record deviations before delivery."
---

# Delivery check

Enter target width, height and frame rate. Compare your output and record deviations before delivery.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Delivery check**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
1080,1920,30
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill video-delivery-specs FILE 1
```

## Review

Inspect the actual rendered stream with ./director media probe. Compare dimensions and frame rate to the target. Check colour, channel count and caption burn-in before delivery.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
