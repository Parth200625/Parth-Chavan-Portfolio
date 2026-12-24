# Asset Placeholder Guide

All media paths for the portfolio are centralized in `js/config/assets.js`.
To replace any placeholder with your real media, either:

1. **Overwrite the matching file** inside `assets/<folder>/` (or save a `.png` / `.jpg` / `.webp` / `.mp4` there), and
2. **Update the path** in `js/config/assets.js` (you do not need to edit any HTML or UI components).

## Directory Map

- `assets/profile/`
  - `portrait-placeholder.svg` -> Replace with your portrait or character artwork (`portrait.png` / `portrait.webp`).
- `assets/tatya/`
  - `cover.svg` -> Main cover image for **Tatya**
  - `screenshot-1.svg`, `screenshot-2.svg` -> Gameplay screenshots
  - `video-poster.svg` -> Poster/thumbnail for gameplay video (set `videoSrc` in `js/config/assets.js` when ready, e.g. `assets/tatya/gameplay.mp4`)
- `assets/marbles/`
  - `cover.svg`, `screenshot-1.svg`, `screenshot-2.svg`, `video-poster.svg`
- `assets/memories/`
  - `cover.svg`, `screenshot-1.svg`, `screenshot-2.svg`, `video-poster.svg`
- `assets/egg-rise/`
  - `cover.svg`, `screenshot-1.svg`, `screenshot-2.svg`, `video-poster.svg`
- `assets/kinda-hard/`
  - `cover.svg`, `screenshot-1.svg`, `screenshot-2.svg`, `video-poster.svg`
- `assets/minecraft-mods/`
  - `cover.svg`, `mobs.svg`, `items.svg`, `mechanics.svg`, `screenshot-1.svg`, `video-poster.svg`
- `assets/certificates/`
  - `unity-2d.svg`, `unity-3d.svg`, `unreal-engine.svg`

