---
name: promo-video
description: "Offer sequence in Video Director. Enter offer, restrictions and end date. Keep the conditions legible."
---

# Offer sequence

Enter offer, restrictions and end date. Keep the conditions legible.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Offer sequence**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Open studio
While seats last
Book by Friday
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill promo-video FILE 1
```

## Review

Check offer dates, market, price and eligibility against the brief. Give conditions enough reading time. Remove placeholder offers.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
