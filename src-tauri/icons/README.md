# App Icons

These icons are **generated** from `icon-source.svg` — do not hand-edit the
PNG / ICO / ICNS files.

The current icon is a **placeholder**: a cast / screencast glyph on an
indigo→cyan gradient. Replace `icon-source.svg` (or supply any 1024×1024 PNG)
with the real artwork, then regenerate:

```bash
# from external/desktop/
rsvg-convert -w 1024 -h 1024 src-tauri/icons/icon-source.svg -o src-tauri/icons/icon-source.png
cargo tauri icon src-tauri/icons/icon-source.png
```

This produces the desktop set referenced by `tauri.conf.json`
(`32x32.png`, `128x128.png`, `128x128@2x.png`, `icon.icns`, `icon.ico`),
plus the Windows `Square*Logo.png` / `StoreLogo.png` and iOS / Android sets.
