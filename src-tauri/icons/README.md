# App icons

This directory must contain the application icons referenced by
`../tauri.conf.json` (`bundle.icon`). The icon binaries are **not** committed
here yet — placeholder only.

Required files:

| File             | Format | Used by                |
| ---------------- | ------ | ---------------------- |
| `32x32.png`      | PNG    | Linux / tray           |
| `128x128.png`    | PNG    | Linux / generic        |
| `128x128@2x.png` | PNG    | macOS retina           |
| `icon.icns`      | ICNS   | macOS bundle           |
| `icon.ico`       | ICO    | Windows bundle         |

## How to generate

Provide a single square source image (1024×1024 PNG recommended) and run:

```bash
pnpm tauri icon path/to/source-icon.png
```

This populates all the files above automatically. Until these icons exist,
`pnpm tauri build` will fail at the bundling step.
