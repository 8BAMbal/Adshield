# AdShield

A lightweight, open-source ad blocker for Google Chrome, built with Manifest V3.

## Features
- Blocks requests to common ad networks using Chrome's `declarativeNetRequest` API
- Hides leftover empty ad containers on pages
- Shows the number of blocked requests on the toolbar icon
- One-click on/off switch in the popup
- Collects no data and makes no network requests of its own

## Installation (for development)
1. Download or clone this repository:
   ```bash
   git clone https://github.com/<your-username>/adshield.git
   ```
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `adshield` folder.

## Usage
- Click the AdShield icon to open the popup and toggle blocking on or off.
- Reload the page after toggling.
- The badge on the icon shows how many requests were blocked on the current tab.

## Project structure
```
adshield/
├── manifest.json   # Extension configuration
├── rules.json      # Blocking rules (declarativeNetRequest)
├── background.js   # Service worker: badge counter and defaults
├── content.js      # Hides leftover ad elements
├── popup.html      # Popup interface
└── popup.js        # Popup logic
```

## Adding block rules
Edit `rules.json`. Each rule needs a unique `id`. Example:
```json
{
  "id": 3,
  "priority": 1,
  "action": { "type": "block" },
  "condition": {
    "requestDomains": ["example-ads.com"],
    "resourceTypes": ["script", "image", "sub_frame"]
  }
}
```
After editing, click the reload icon on the extension card at `chrome://extensions`.

## Privacy
AdShield does not collect, store or transmit any personal data. The only thing
saved is your on/off preference, which stays in your browser.

## Contributing
Issues and pull requests are welcome. If a site breaks, please open an issue
with the site URL and what stopped working.

## License
Released under the [MIT License](LICENSE).

## Credits
Domain lists and ideas are inspired by public filter-list projects such as
EasyList and EasyPrivacy. If you bundle any third-party list, credit it here
and follow its license.
