# Start here — moving Mumma & Aayu into Claude Code

You've got a working Stage 1 (Mumma's Corner + Kitchen + Aayu). Here's how to pick it up in Claude Code.

## 1. One-time setup (Windows / your Lenovo LOQ)
1. Install **Git for Windows** from git-scm.com (defaults; keep "Add Git to PATH" checked).
2. Open **PowerShell** and install Claude Code:
   ```
   irm https://claude.ai/install.ps1 | iex
   ```
3. **Close PowerShell, open a fresh one**, then check:
   ```
   claude --version
   claude doctor
   ```
   (Claude Code needs a paid plan — Claude Pro or Max — or an API key.)

## 2. Put the project somewhere and open it
1. Make a folder, e.g. `C:\Users\<you>\projects\mumma-aayu`, and copy these files into it:
   `index.html`, `manifest.json`, `sw.js`, `CLAUDE.md`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, and the empty `photos/`, `sounds/`, `voice/` folders.
2. In that folder, start version control and launch Claude Code:
   ```
   cd projects\mumma-aayu
   git init
   claude
   ```
   Claude Code reads `CLAUDE.md` automatically — that's the whole spec, so it already knows the plan.

## 3. Preview while you build
In a second terminal in the same folder:
```
python -m http.server 8000
```
Open `http://localhost:8000` in Chrome. (A server is needed for the app to install + work offline.)

## 4. Kick off Stage 2 — paste this to Claude Code
> Read CLAUDE.md. Stage 1 (Mumma's Corner + Kitchen + Aayu) is done and working in index.html.
> Before writing code, give me a short plan for Stage 2 — the Bichroom, Bathroom, Garden, and
> Wardrobe (including the Kanhaji outfit and all animal outfits, hats, glasses), with per-room
> wallpapers and the bath/sleep/play interactions. Wait for my "go" before building. Keep all
> existing Stage 1 features intact, follow the conventions and the emotional-safety rules in
> CLAUDE.md, and remember Aayu is SVG so use setAttribute("class", …), never .className.

## 5. When you want the APK
Deploy the folder to GitHub Pages (like ARISE), copy the live URL, paste it into **PWABuilder.com**,
download the generated `.apk`, transfer it to her phone, and install. Then add real giggle/sob/lullaby
clips into `/sounds` and `/voice` and point `CONFIG.sounds` at them.

Tip: inside Claude Code, run `/init` once if you ever want it to refresh its understanding of the codebase.
