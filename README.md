# Skip2Zip (Chrome Extension)

Autofills empty **City**, **State**, and **Country** fields when you type a 5-digit US ZIP code.

## Files
- `manifest.json` — Manifest V3 extension config.
- `content.js` — Detects 5-digit ZIP input, checks local fallback/cache, queries `api.zippopotam.us`, and fills empty fields using React-safe events.
- `popup.html` / `popup.js` — On/off toggle stored in `chrome.storage.local`.
- `LICENSE` — MIT License.

## Install (Load Unpacked)
1. Download or clone this repo.
2. Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
3. Turn **Developer mode** ON (top right).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. skip2zip.mp4

## Known Limitations
- Built for standard HTML and React/Vue text inputs.
- Complex portals with custom searchable State dropdowns (e.g., Workday) may require manual selection.
- Never overwrites fields that already have a value.


https://github.com/user-attachments/assets/bbfd3bbc-719c-437a-bc00-71bc56189d2e


## Privacy & Removal
- No telemetry, accounts, or keystroke logging.
- Only sends the 5-digit ZIP code to `api.zippopotam.us` when not already cached or in `LOCAL_ZIPS`.
- Remove via `chrome://extensions` -> **Remove**.

## Credits
Built by **peeerpioneers** with architecture, debugging, and code assistance from **Gemini**.
