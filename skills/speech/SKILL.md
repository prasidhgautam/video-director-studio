---
name: speech
description: "Voiceover session in Video Director. Enter narration to get a word count, reading time and recording cues. Use Record voiceover to attach a take."
---

# Voiceover session

Enter narration to get a word count, reading time and recording cues. Use Record voiceover to attach a take.

## Run locally

Select a scene in the standalone Studio, open the skill workbench and choose **Voiceover session**. Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.

Example input

```text
Welcome to the morning flight.
```

Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.

```bash
./director skill speech FILE 1
```

## Review

Compare the 150-word-per-minute estimate to the actual reading. Record your own permitted take. Review pacing, pronunciation and background noise.

Recorded narration only. No speech synthesis.
Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.
