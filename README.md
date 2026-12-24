# Video Director Studio

Turn raw footage and a reference reel into an editable storyboard. Compare both clips, adjust each shot and approve the sequence before rendering an MP4. **Free mode runs locally without API keys or an installed skill library.**

[Download v0.1.0-rc.2](https://github.com/prasidhgautam/video-director-studio/releases/tag/v0.1.0-rc.2) · [Install on macOS](INSTALL.md) · [Watch the 74-second walkthrough](https://github.com/prasidhgautam/video-director-studio/releases/download/v0.1.0-rc.2/walkthrough.mp4) · [Follow the illustrated demo](docs/DEMO.md)

![Three-scene storyboard with the pacing reference on the left and the captioned edit on the right](docs/media/storyboard.png)

## Run it locally

Tested on Apple Silicon with Python 3.11, Node.js 22, npm and FFmpeg with ffprobe and libx264. Setup downloads dependencies. Use the [installation guide](INSTALL.md) for prerequisites, ZIP installation and troubleshooting.

```bash
git clone --branch v0.1.0-rc.2 https://github.com/prasidhgautam/video-director-studio.git
cd video-director-studio
bash setup.sh
bash start.sh
```

Open [Studio on this computer](http://127.0.0.1:47273/). Choose **Try First Light** for a nine-second sample with three editable shots. Leave the terminal open while you work. Stop the server with Ctrl+C after saving.

## From footage to final cut

1. **Import** your raw clip and an optional reference. Match the spacing of detected cuts or start with an independent edit. Reference footage stays out of the export.
2. **Edit** the storyboard. Trim, split or reorder shots, time captions, change framing and add cleared artwork, cutaways or narration. Preview [225 presets across 13 families](Studio%20presets.md) or use local suggestions.
3. **Review** each scene in Compare. Check the complete sequence and confirm media rights before approving the storyboard. Editing after approval reopens review.
4. **Export** a 30 or 60 fps H.264 SDR MP4, a rights report or an OpenTimelineIO cut list. The video uses the review media. Keep originals for finishing. Studio retains effects, text styling and mixes in the local project.

[See the full Studio guide](Studio%20guide.md) for media limits, project storage and export details.

## What the standalone edition includes

Open **73 skills · Open workbench** in the scene inspector. Search by name or task, replace the example input and inspect the result before applying it. Try **Style sampler** on a reference, **Ranked bars** for a chart or **Estimate** for a production budget.

| Area | Built into this release | Where the original tools still matter |
| --- | --- | --- |
| Direction and editing | Briefs, shot timing, palette estimates, source trims, captions and local rendering | Reference analysis estimates visible choices. It cannot recover hidden layers. |
| Graphics | Original motion presets, titles, charts and scene recipes | Custom compositions, Adobe execution and some interchange files require a separate host. |
| Voice and presenters | Microphone recording, imported narration, recorded presenters and cleared audio | The bundle does not clone voices, synthesize presenters or generate music. |
| 3D | WebGL2 lab, orbit controls, shader and physics previews, model export and GLB optimization | Capture a lab animation and import it as a cutaway. Hardware VR needs compatible equipment. |
| Production | Estimates, revision notes, delivery checks and 42 FFmpeg command interfaces | The FFmpeg executable is installed separately. |

All [73 task IDs](references/skills.md) have local implementations. Some produce a plan, file or interactive preview. Others change the scene directly. The guide lists the scope of each replacement.

| Browse local motion presets | Inspect a skill before applying it |
| --- | --- |
| ![Caption preset library](docs/media/presets.png) | ![Style sampler in the skill workbench](docs/media/workbench.png) |

## Use the master skill or CLI

Keep the bundle together. Point your agent at [SKILL.md](SKILL.md) and [AGENTS.md](AGENTS.md), or place a separate copy in a supported project skill directory such as `.agents/skills/video-director`. Run commands from the bundle root. The existing specialist library can stay in place.

```bash
./director doctor
./director route "reference reel with captions"
./director skills chart-animation
./director media --help
./director media probe "Studio samples/Balloon flight.mp4"
```

See [CLI tools](references/tools.md) and [workflow routes](references/routes.md). For Studio projects, use the review and render controls in Studio.

## Privacy, cost and licensing

Free mode blocks the integrated paid routes. Optional local English transcription requires a separate model download. **Paid APIs** offers confirmed per-scene requests for transcription or text-based styling suggestions. Switching modes alone sends nothing. Rendering stays local. See [data handling](SECURITY.md).

Original code, standalone workflows, presets and First Light samples are [MIT licensed](LICENSE). See [third-party notices](NOTICE.md) for the bundled toolbox, map data and external dependencies. Confirm permissions for each recording, performer, font and brand asset. A rights report records your decisions.

## Verification

Run `TEST_PORT=47275 bash verify.sh` after setup. The suite exercises all 73 handlers, checks all 225 presets, tests the approval gate and decodes rendered fixtures. [Verification details and limitations](VERIFICATION.md) · [Changes](CHANGELOG.md) · [Optional CI configuration](docs/verify.example.yml)
