# Offline references for MultiLED Blink (1.8.7 to 1.8.10)

All files are in this `docs/` folder and indexed with exact pages in `src/references/index.json` (key in brackets), so
a lesson can link to the right page with no internet. Downloaded or printed on 9 December 2026. Licence texts are in
`licenses/`.

| Key | File | Source | Licence | Used for |
|---|---|---|---|---|
| progit | progit.pdf | *Pro Git*, 2nd edition, Scott Chacon and Ben Straub, official release (github.com/progit/progit2, May 2026 build) | CC BY-NC-SA 3.0 (licenses/progit-…) | What version control is, first-time setup, `git init`, the three states and the staging area, `status`, `add`, `diff`, `commit`, `log`, undoing (`restore`), remotes, tags, branches, merging (fast-forward), `.gitignore` |
| ghdesktop | github-desktop-guide.pdf | Printed pages of docs.github.com (GitHub Docs) | CC BY 4.0 (licenses/github-docs-…) | Installing and signing in, configuring Git, adding a local repository, committing and reviewing changes (selecting lines = staging), branches, history, stashing, pushing, amending, undoing, reverting, tags, ignoring files, adding local code to GitHub from the command line |
| gitref | git-reference-manual.pdf | Printed pages of git-scm.com/docs (the Git manual pages) | GPL-2.0, part of Git (licenses/git-docs-…) | Exact options of `git init`, `status`, `add`, `diff`, `commit`, `log`, `restore`, `branch`, `switch`, `merge`, `remote`, `push`, `tag`, and the `gitignore` format |
| wiki_led_vcs | led-and-version-control-wikipedia.pdf | Printed Wikipedia articles "LED circuit" and "Version control" | CC BY-SA 4.0, text by Wikipedia contributors | Series resistor of an LED; what version control is for |

Already in the course and reused: `arduino_ref` (pinMode, digitalWrite, millis, delay), `cpp_ref` (header files,
`#pragma once`, storage class and linkage, `constexpr`, `const`), `beej_c` (multifile projects, `static` and `extern`),
`pio_docs` (PlatformIO IDE for VS Code, platformio.ini, `[env]`, `monitor_speed`, `upload_port`, `build_flags`, `lib_deps`,
LDF, `pio project init`, `pio run`, `pio device monitor`, Espressif 32, board esp32dev), `velxio_docs` (welcome, interface
tour, placing components, wiring, part inspector, keyboard shortcuts, saving and opening, compile and run, serial monitor,
oscilloscope, ESP32 DevKit V1, FAQ), `arduino_esp32` (GPIO), `datasheet` (strapping pins, GPIO 5).

`printed-docs-manifest.json` lists every printed page with its URL and first page in the PDF. The printed PDFs were made with
headless Microsoft Edge, one bookmark per page.

## Figures

`src/references/figures.json`, ids `gd-*` (15 screenshots cut from github-desktop-guide.pdf by
`src/tools/extract_figures.py`): gd-file-options, gd-options-accounts, gd-options-git, gd-add-local, gd-publish-repo,
gd-changes-list, gd-select-lines, gd-commit-box, gd-push-origin, gd-current-branch, gd-new-branch, gd-history,
gd-history-diff, gd-undo, gd-create-tag. They come from GitHub Docs (CC BY 4.0): each caption must credit
"GitHub Docs, CC BY 4.0".

Added in 2.2: ids `pio-*` (pio-install, pio-home, pio-wizard, pio-editor, pio-toolbar, pio-tasks), crops of the printed
PlatformIO docs (Apache-2.0, `licenses/platformio-docs-Apache-2.0-LICENSE.txt`; caption credit "PlatformIO docs,
Apache-2.0"), and ids `velxio-mlb-*` (interface, running, picker, inspector, new, scope, modules, error): screenshots of
Velxio running this project, taken on this PC (`Images/velxio-mlb-*.png`). Velxio is AGPL-3.0; its documentation states no
licence, so no picture is cropped from it: the lessons use these own screenshots and only link to its pages.

Pro Git is CC BY-NC-SA 3.0 (non-commercial): fine for this free course; quote it briefly and cite it, never sell it.

## Project files

`src/subprojects/multi_led_blink/` holds the project at each commit of the tutorial (`steps/step0` to `steps/step4`; step4 is
the original BlinkLEDs project, unchanged) and the real output of every git command of the tutorial (`git/*.txt`), recorded
with a neutral author and fixed dates so the hashes are reproducible. Since 2.2 it also holds `pio/*.txt` (the real output
of `pio --version`, `pio boards`, `pio project init`, three builds, the target list and clean, with the user's paths
replaced by `C:\Projects\MultiLedBlink` and `C:\Users\you`) and `velxio/MultiLedBlink-step1..4.vlx` (the circuit and code
of steps 1 to 4 as Velxio projects: File > Open project). See its README.

## Tools on this PC (checked 9 December 2026)

| Tool | Version | Note |
|---|---|---|
| Git for Windows | 2.56.1 | `git` on PATH |
| GitHub Desktop | 3.7.1 | `%LOCALAPPDATA%\GitHubDesktop`, has its own bundled Git |
| PlatformIO Core | 6.2.0 | espressif32 8.0.0; board `nodemcu-32s` builds all five steps |
| Velxio | browser | velxio.dev, or the local Docker image on http://localhost:3080 (works offline once pulled); first ESP32 build about 8 min, then seconds |
