---
name: motion-pricing
description: "Estimate in Video Director. Enter hours, hourly rate, expenses and contingency percent. Numbers use your chosen currency."
---

# Estimate

Enter hours, hourly rate, expenses and contingency percent. Numbers use your chosen currency.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Estimate**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
8,50,20,10
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill motion-pricing FILE 1
```

## Review

Multiply hours by rate, add expenses and apply contingency to that subtotal. State the currency and exclusions. Confirm the estimate before using it in an offer.

Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
