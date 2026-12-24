# Install Video Director Studio

The tested platform is macOS on Apple Silicon. Use a writable local folder. The standalone bundle includes the master skill, all 73 task handlers, Studio and sample footage. It needs local runtimes and a network connection during installation. No paid account is required.

## 1. Check prerequisites

Open Terminal. Check what is already available before installing missing tools.

```bash
python3.11 --version
node --version
npm --version
ffmpeg -version
ffprobe -version
ffmpeg -hide_banner -encoders | grep libx264
```

Use Python 3.11 with venv, a standard Node.js 22 installation with npm and native addon support, and FFmpeg with ffprobe and the libx264 encoder. Git is optional for ZIP installs. A modern desktop browser is required. Chrome was used for the demo. Only the 3D lab requires WebGL2.

If you already use Homebrew, install just the missing packages. For a machine missing all three, run

```bash
brew install python@3.11 node@22 ffmpeg
export PATH="$(brew --prefix node@22)/bin:$PATH"
```

If you use a versioned Node installation, select it in each new shell. Repeat the checks above before setup.

## 2. Get the release

Choose one method. Keep the original folder structure, including the samples and vendor notices.

**ZIP** — Download `video-director-v0.1.0-rc.2.zip` and `SHA256SUMS` from the [release page](https://github.com/prasidhgautam/video-director-studio/releases/tag/v0.1.0-rc.2). From the download folder, verify the named ZIP and extract it into a fresh directory.

```bash
grep '  video-director-v0.1.0-rc.2.zip$' SHA256SUMS | shasum -a 256 -c -
unzip video-director-v0.1.0-rc.2.zip -d studio-rc2
cd studio-rc2/video-director
```

Continue only if the checksum reports OK. GitHub's automatically generated source archives have different checksums and folder names.

**Git** — To check out the tested release directly, run

```bash
git clone --branch v0.1.0-rc.2 https://github.com/prasidhgautam/video-director-studio.git
cd video-director-studio
```

## 3. Set up and start

In the folder containing `director` and `setup.sh`, run

```bash
bash setup.sh
./director doctor
bash start.sh
```

Setup creates a local Python environment, installs locked Node dependencies and builds the browser lab. The doctor should report 73 skill manuals, 225 presets and 14 built-in workflows. The server prints its local address. Open [Studio](http://127.0.0.1:47273/) and keep the terminal open. After setup you can also launch with **Video Director.command** if the same tools are on your shell path.

## 4. Test a first edit

Choose **Try First Light**. Expect Free mode, three unapproved scenes and a disabled render button. Play the nine seconds, edit a caption and follow the [sample walkthrough](docs/DEMO.md). For a full technical check, use a separate terminal in the same directory.

```bash
TEST_PORT=47275 bash verify.sh
```

Tests write fixtures under `checks/`. Rejected requests during the gate tests are intentional. Look for the PASS messages, 225 distinct signatures, 6,750 decoded preset frames and 73 matching manuals. See [verification](VERIFICATION.md).

## 5. Optional features

- For local English speech timing run `bash setup-speech.sh` and restart. This downloads Faster Whisper and tiny.en. Leave transcription unchecked for silent clips or manual captions. The model is English-only.
- For optional paid transcription or styling, supply `OPENAI_API_KEY` or `ELEVENLABS_API_KEY` through the launch environment. Keep secrets out of files, screenshots and issues. Restart Studio, choose **Paid APIs** and review each individual request. See [privacy](SECURITY.md).
- For agent use, keep the entire directory intact and point your agent to [SKILL.md](SKILL.md). The UI works independently.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Python cannot be found | Run `PYTHON=/absolute/path/to/python3.11 bash setup.sh` with your actual interpreter. |
| Native Canvas fails to load | Switch to a standard Node 22 build matching your CPU and rerun setup. Avoid embedded Node runtimes. |
| Port already in use | Start with `STUDIO_PORT=47274 bash start.sh` and open the printed URL. Keep port 47275 free for the tests. |
| Blank lab | Check WebGL2 and hardware acceleration, then rerun setup to rebuild the lab. |
| Cannot render | Check free disk space, FFmpeg and libx264. Review every modified scene and approve the current storyboard. |
| Basic CLI caption render fails | Check for FFmpeg drawtext support. Studio uses its own Canvas renderer. |

## Save, upgrade or remove

Wait for **Saved locally** and stop the server with Ctrl+C. Preserve `projects/local/studio/` before moving or removing the app. It contains media, decisions and exports. Keep separate backups of the original footage. Install a new release in a fresh folder and test it with the sample before moving a copy of a project. Avoid opening the same project in two tabs. Removing the app folder also removes any projects inside it.
