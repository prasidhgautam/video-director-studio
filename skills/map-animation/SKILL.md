---
name: map-animation
description: "Route map in Video Director. Enter origin latitude, longitude, destination latitude and longitude. Uses local coastline data."
---

# Route map

Enter origin latitude, longitude, destination latitude and longitude. Uses local coastline data.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Route map**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
28.61,77.21,19.08,72.88
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill map-animation FILE 1
```

## Review

The map uses a world projection and an illustrative curved path. Verify coordinate order. Avoid routes crossing the date line without manual correction.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
