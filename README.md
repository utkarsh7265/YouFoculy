# YouFoculy

YouFoculy is a Chrome extension that declutters YouTube: hides Shorts, recommended videos, comment section, and attempts to remove/skip ads — all togglable from the popup.

## Installation (developer / local)
1. Save this project folder `focus-tube/`.
2. Add icon PNGs in `icons/` (16/32/48/128).
3. Open Chrome → Extensions → Load unpacked → select the `focus-tube/` folder.

## Files
- `manifest.json` – MV3 manifest (permissions: storage, scripting).
- `content.js` – main content script: removes DOM elements, observes mutations.
- `service-worker.js` – background worker for defaults and future commands.
- `popup.*` – UI to toggle features.
- `styles/hide-selectors.css` – CSS rules toggled by JS classes.

## Notes, Limitations & Privacy
- This extension uses DOM/CSS removal and UI interactions to avoid network-level ad blocking (MV3 declarativeNetRequest rules are not used).
- It requires `chrome.storage` and runs only on `youtube.com`.
- No external servers are contacted, and no data is collected beyond sync settings (stored with `chrome.storage.sync`).
- YouTube changes its DOM frequently; the extension uses MutationObserver to react, but occasional updates to selectors may be needed.

## Contributing / extending
- Add a simple analytics-free usage counter (stored locally) for internal insights.
- Add keyboard shortcuts via `commands` in `manifest.json`.
- Add a whitelist / site-specific settings.