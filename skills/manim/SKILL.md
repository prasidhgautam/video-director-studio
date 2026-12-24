---
name: manim
description: "Math plot in Video Director. Enter a, b and c to animate y = ax² + bx + c over −3 to 3."
---

# Math plot

Enter a, b and c to animate y = ax² + bx + c over −3 to 3.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Math plot**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
0.5,0,-1
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill manim FILE 1
```

## Review

Check the polynomial at x equal to minus three, zero and three. The vertical extent adapts to the largest magnitude. Label the scale separately for quantitative comparisons.

Local quadratic plotter. Arbitrary Manim Python scenes are outside this renderer.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
