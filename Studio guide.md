# Video Director Studio

Open [Studio](http://127.0.0.1:47273/) on this Mac. If it is stopped, double-click [Video Director.command](Video%20Director.command) and keep its Terminal window open. Refresh existing tabs after upgrading.

## Start in Free mode

1. Upload a raw video and an optional reference. Ordinary SDR MP4 and MOV are preferred. Allow disk space for copies, working files and exports. Local English transcription uses Faster Whisper tiny.en. For other languages edit the captions manually or choose an optional API.
2. Match reference spacing to distribute detected hard cuts across the source. Otherwise Studio uses speech groups or evenly spaced shots. Compare the reference and source side by side. Motion, contrast and edge density are estimates. The most detailed third may contain text or other objects. Use the colour swatches to set a scene accent.
3. Trim, split and reorder scenes. Source times refer to the uncut clip. Use **225 presets** to browse [13 families](Studio%20presets.md). Hover for previews, enable Preview on footage to see the source, or try **Suggest locally**. Select a preset again to remove it. Use Graphics & typography for title, font, speed, accent and chart percentage. Set animation duration with the scene or caption in and out times. A graphic uses the caption if its own title is blank. Avoid stacking multiple headline treatments in the same space.
4. Use Project media & voiceover to import cleared media up to 100 MB per asset. Acceptable imports include PNG, JPEG, WebP, SVG rasterized by the browser, the first page of a PDF, a cutaway video or an existing audio file. Record voiceover uses your microphone only on request. Isolate centred object estimates a foreground on a still using GrabCut. Check the edges. World map creates a local Natural Earth overlay with an optional location marker. Product presets can animate it.
5. A cutaway starts from its first frame and fills the scene, cropping to fit and holding the last frame when short. Original dialogue continues. Additional audio starts at scene in and ends at the earlier of scene out or the end of the asset. Files are limited to the first 30 minutes. Next audio peak locates a likely rhythmic attack for manual alignment. Recheck assets after splitting a scene because both halves inherit the settings and restart the asset.
6. Review each scene and confirm the full storyboard and media rights. Changes reopen review. Projects created with the earlier renderer require a fresh storyboard confirmation. Existing exports are kept. Choose source size or 2× interpolation before approval. The local render uses a 30 or 60 fps H.264 SDR MP4 and the review media. A 2× export does not recover lost detail. Browser and native Canvas typography can differ slightly. Inspect the downloaded file.
7. Export the rights report for your records. Timeline downloads an OpenTimelineIO file with local source paths, cuts and basic metadata. Application-specific effects, overlays, mixes and text styling are preserved in Studio. Use the MP4 for the composed result.

## Skill workbench

Open the workbench from the scene inspector. The search field matches skill names and category labels. Replace example values. Review inputs and proposed timing before applying. A sequence replaces only the selected scene, so select the full intended interval first. Existing captions or media may be replaced by the new layout. Use Undo immediately to restore the previous version. **Clear custom effect** removes custom graphics and the scene flag for high-rate export. If any scene requests 60 fps the entire export uses that rate. The rights report shows the project rate and most recently applied skill per scene.

For audio timing import a cleared track in Project media first. Newly imported tracks include amplitude samples and estimated attack times. For speech cues use local transcription or check the fallback insert. Map paths are illustrative. Exported HTML, Lottie, SVG, JSX and GLSL files are independent handoffs and need suitable viewers. See [the skill guide](references/skills.md).

## Switch between Free and Paid APIs

The top selector applies to the current project and persists across reloads. Switching keeps edits and does not itself send data. Free mode blocks paid routes on the local server. All renders are local. Presets and cleared assets are available in either mode.

Paid mode enables per-scene services if their keys are already available in the server launch environment. OpenAI Whisper uses OPENAI_API_KEY. ElevenLabs Scribe v2 uses ELEVENLABS_API_KEY. Each receives the selected source audio only, up to five minutes. OpenAI GPT-4.1 mini suggestions use OPENAI_API_KEY and send caption, graphic title, duration and the preset list. Confirm the individual request before transmission and review its result before applying. Providers may bill even if you decline the resulting edit. Turning off paid mode does not recall earlier uploads or cancel charges. Keep keys outside the workspace. Restart Studio after changing the launch environment.

## Commercial use

The local preset library is independently authored. Both modes share the same local presets. Verify rights for each client, including performers and audio. The report records confirmations and use. It cannot establish ownership. Natural Earth coastlines are [public domain](https://www.naturalearthdata.com/about/terms-of-use/) and were rounded to two decimal places.

## Files and maintenance

Projects live under projects/local/studio/ followed by the URL fragment. Keep one active editing tab per project. Media, review copies, state.json and versioned exports stay there. Rights reports and timelines can contain private project details. The server only listens on loopback. Avoid sharing access to this Mac while the server is running.

For setup see [Installation](INSTALL.md). For checks see [verification](VERIFICATION.md).
