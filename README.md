<p align="center">
  <img src="./icons/icon128.png" width="96" height="96" alt="Zoom Toggle logo">
</p>

<h1 align="center">Zoom Toggle</h1>

<p align="center">
  Switch between <strong>100%</strong> and <strong>110%</strong> page zoom across all Chrome tabs with one click.
</p>

<p align="center">
  <a href="./manifest.json"><img src="https://img.shields.io/badge/version-1.1-2563eb" alt="Version 1.1"></a>
  <img src="https://img.shields.io/badge/Chrome-Manifest_V3-188038" alt="Chrome Manifest V3">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-GPLv3-475569" alt="GNU GPL v3"></a>
</p>

## Features

- Click the toolbar icon to change zoom without opening a popup.
- Hover over the icon to see the next zoom level.
- Use a customizable keyboard shortcut to keep your hands on the keyboard.

## Install

[Get Zoom Toggle on the Chrome Web Store](https://chromewebstore.google.com/detail/zoom-toggle/dobimkcobhljhkbgjggfkdjfljgbkheg)

### Install locally

1. Clone this repository or download and extract the ZIP. No build step is needed.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing [manifest.json](./manifest.json).
4. Open Chrome’s **Extensions** menu and pin **Zoom Toggle** to the toolbar.

## How it works

On installation, all open tabs in all Chrome windows switch to **110%**. Click the icon or use the shortcut to switch them all to **100%**, then again for **110%**. The extension remembers your selection across restarts and applies it when pages finish loading. This can override manual site zoom changes. Chrome restricts zoom on some browser pages.

## Keyboard shortcuts

| Platform | Default shortcut |
| --- | --- |
| Windows and Linux | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> |
| macOS | <kbd>Option ⌥</kbd> + <kbd>Shift ⇧</kbd> + <kbd>Z</kbd> |

To change, assign, or remove the shortcut, open `chrome://extensions/shortcuts`.

## Privacy

Zoom Toggle works offline and uses local storage to remember your zoom selection. The extension
does not collect personal data, run analytics, or make network requests.

## License

[GNU General Public License v3.0](./LICENSE)
