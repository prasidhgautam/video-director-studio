# Release candidate 2 checks

Test platform was macOS on Apple Silicon with Node 22.12, Python 3.11 and a local FFmpeg build. Reproduce with bash setup.sh followed by bash verify.sh. The suite uses loopback, test fixtures and the checks directory. It does not submit a paid request.

| Area | Coverage |
|---|---|
| Skill registry | 73 unique IDs match the requested names. Each has an original SKILL.md, example, local handler and review steps. The suite verifies generated manuals and executes every sample request. |
| Local workflows | 14 routing groups, 42 FFmpeg command help checks and a local media probe. A separate quick run exercised copy and precise cuts, reframing, captions and export. |
| Workbench | Tests cover budgets, contrast, reference timing, cutaway matching, audio offsets, rejected inputs and eight independent card layouts. Some results are files, plans or lab handoffs. |
| Visual output | A 60 fps sequence uses 51 visual recipes and decodes 765 frames. The 225-preset suite checks unique multi-frame signatures and decodes 6,750 frames. |
| 3D | A triangle GLB is processed and read back, and a simulated rigid body collides and rebounds. The lab was checked in a local browser for orbit metrics, physics, shader and React scene switching and GLB, OBJ, STL and USDZ export completion. |
| Studio | Local First Light demo, three unapproved shots, Free-mode API blocking, rights and timeline files, invalid skill rejection, an isolated synthetic project with a chart, reorder, approval, export and invalidation. A browser check exercised estimate calculation, chart application and reload. |

The test counts describe specific exercises. They do not imply complete parity with third-party software. Hardware VR, spatial audio listening, WebM capture, optional speech download, live API access, Adobe execution, target-player compatibility, every FFmpeg combination and GitHub-hosted CI remain unverified. The 3D lab is an interactive separate view. To use its animation in a scene, record a muted cutaway and import it. Review [the exact capability list](references/skills.md) before selecting a workflow.

## Public walkthrough check

A separate headless Chrome test used an isolated Studio instance, the two First Light samples, Free mode and no provider credentials. It imported the clips, matched cuts, opened Style sampler, set all three captions, applied the punch-in and camera move, played the sequence and checked that rendering was locked. It exercised scene and storyboard confirmations on this synthetic fixture only, then downloaded the [nine-second result](docs/media/first-light.mp4). The [walkthrough](docs/DEMO.md) uses screenshots captured during that run.

The optional [GitHub Actions example](docs/verify.example.yml) is inactive. To enable it in a repository you maintain, review it and copy it to `.github/workflows/verify.yml` with workflow permissions. It runs the same local checks on a macOS runner. Check your account's runner allowances first.
