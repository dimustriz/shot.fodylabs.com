# Chrome Web Store — Privacy / permissions form (FodyShot)

Copy-paste answers for the "Privacy" tab of the store listing.

## Single purpose (≤1000 chars)

FodyShot captures a screenshot of the visible tab and lets you annotate it — with a selection area, arrows, lines, shapes, text, a highlighter, blur and numbered steps — then save or copy the result. Everything is processed locally in the browser; screenshots are never uploaded.

## Permission justification

### activeTab
Captures the visible tab only when the user clicks the toolbar icon (or uses the capture shortcut). It grants temporary access to the active tab at that moment; FodyShot does not read pages in the background or on other sites.

### storage
Stores the user's settings (image format, auto-download, auto-blur, open-editor) and the cached Pro-license status. All of it lives in chrome.storage on the user's device; none is uploaded.

### downloads
Saves the exported image to the user's disk when they click "Save".

### alarms
Re-verifies the Pro license once a day so a refunded license is deactivated.

### scripting
Injects the optional auto-blur script into the active tab after capture, so sensitive text (emails, card numbers, API keys) is blurred in the page before the screenshot is taken. It runs only after the user initiates a capture.

### clipboardWrite
Copies the exported image to the clipboard when the user clicks "Copy".

## Data usage

- Personally identifiable information: No
- Health information: No
- Financial and payment information: No
- Authentication information: No
- Personal communications: No
- Location: No
- Web history: No
- User activity: No
- Website content: **Yes** — the extension captures a screenshot of the tab the user is viewing, only when they click the toolbar icon. The screenshot is processed locally and exported at the user's request; it is never stored or transmitted to us.

## Certifications

All three checkboxes: Yes (we do not sell/transfer user data; we do not use it for unrelated purposes; we do not use it for creditworthiness/lending).

## Privacy policy URL

https://shot.fodylabs.com/privacy/
