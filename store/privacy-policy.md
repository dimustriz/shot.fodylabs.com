# Privacy Policy — FodyShot

_Last updated: 2026-12-04_

FodyShot is a Chrome extension that captures screenshots of the visible tab and lets you annotate and export them. This policy explains what data the extension handles.

## Data stored locally

All of the following is stored in your browser via `chrome.storage` and never leaves your device except as described in "Network requests" below:

- **Settings** — your preferences (image format, auto-download, auto-blur, open-editor).
- **Pro status** — a cached flag indicating whether you have an active license (set by the payment provider).

Settings may sync between your Chrome profiles if you have Chrome Sync enabled.

## Screenshots

Screenshots are captured from the tab you are viewing and processed entirely on your device. They are never uploaded, transmitted or stored by FodyShot.

## Network requests

- **FodyLabs payments worker** — used to verify your license and to initiate checkout. Payments are handled by **Paddle**, which acts as the merchant of record; FodyShot does not see or store your card data.

## Permissions

- **activeTab** — captures the visible tab only when you click the toolbar icon; FodyShot does not read pages in the background.
- **storage** — for settings and the cached license status.
- **downloads** — saves the exported image to your disk when you click "Save".
- **alarms** — re-verifies the Pro license once a day so a refunded license is deactivated.
- **scripting** — injects the optional auto-blur so sensitive text (emails, cards, keys) is blurred in the page before the capture; it runs only after you click the toolbar icon.
- **clipboardWrite** — copies the exported image to the clipboard when you click "Copy".

## What FodyShot does NOT do

- No analytics, no tracking, no advertising.
- No collection or sale of personal data.
- No reading of your browsing history, bookmarks, or any page content beyond the screenshot you explicitly capture.

## Contact

For questions about this policy, contact the extension developer via the Chrome Web Store support link.

## Third-party services

- **Paddle** — merchant of record (payments, invoicing and tax). See Paddle's privacy policy for details.
