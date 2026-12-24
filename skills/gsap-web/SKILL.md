---
name: gsap-web
description: "Scroll timeline in Video Director. Export an offline scroll-linked animation using browser APIs."
---

# Scroll timeline

Export an offline scroll-linked animation using browser APIs.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Scroll timeline**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Scroll to explore
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill gsap-web FILE 1
```

## Review

Open the HTML locally and scroll in both directions. Check reduced motion in the system settings. Verify that the title remains visible without animation.

Native browser timeline. No GSAP dependency.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
