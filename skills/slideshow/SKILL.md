---
name: slideshow
description: "Slide deck in Video Director. One slide title per line. Export an offline keyboard presentation or apply timed slides."
---

# Slide deck

One slide title per line. Export an offline keyboard presentation or apply timed slides.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Slide deck**. Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.

Example input

```text
Welcome
How it works
Questions
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill slideshow FILE 1
```

## Review

Check each heading independently. The HTML deck advances with arrow keys. Test both ends of the deck and keep backup slides separate from the timed video.

Linear local deck with keyboard navigation.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
