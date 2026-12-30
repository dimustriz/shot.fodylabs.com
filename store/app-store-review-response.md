# App Store Review — Response to Guideline 2.1 (Information Needed)

> Paste the section "Review Response (English)" below into App Store Connect:
> 1. Resolution Center reply, and
> 2. the "App Review Information → Notes" field (for future submissions).
>
> FodyShot is a **menu bar utility** (no Dock icon, no window on launch except a brief
> splash). Make sure the reviewer reads the "Reviewer note" first — it explains how to
> actually use the app.

---

## Reviewer note (put this at the top)

FodyShot is a menu bar app. After launch it shows a short splash, then lives in the
macOS menu bar (top-right, FodyShot icon). There is no Dock icon and no main window.
To use it, click the menu bar icon → "Capture" (or press the default hotkey ⌘⇧S) and
grant **Screen Recording** permission when macOS asks. All screenshots are processed
locally and never uploaded.

---

## Review Response (English)

**1. Screen recording**

The attached recording, captured on a physical Mac running the latest macOS, shows the
full typical flow starting from launch: splash → menu bar icon → "Capture" (⌘⇧S) →
Screen Recording permission → drag a region → annotate (arrow, rectangle, text, blur) →
copy to clipboard (⌘C) and save as PNG (⌘S). It also shows the Pro flow: Settings →
License → "Buy Pro" (StoreKit) and "Restore Purchases".

FodyShot has **no account registration, login, or account deletion** — there is no
account system. It has **no user-generated content or sharing/community features**, so
there are no reporting or blocking mechanisms. The only paid content is the Pro unlock,
demonstrated in the recording.

**2. Purpose and target audience**

FodyShot is a fast, local screenshot annotator. It captures a region of the screen and
lets the user annotate it with vector arrows, shapes, text and blur, then copy or save a
clean PNG. Target audience: developers, designers, support/QA staff and content creators
who need quick, polished screenshots without cloud storage or an account.

**3. Setup and access instructions**

- Install and open FodyShot from Applications.
- Grant **Screen Recording** permission (System Settings → Privacy & Security → Screen
  Recording) when prompted on first capture.
- Click the menu bar icon → "Capture", or press the default hotkey **⌘⇧S**.
- Drag a region, annotate, then press ⌘C (copy) or ⌘S (save).
- Pro: open the menu bar icon → Settings → License tab → "Buy Pro" / "Restore Purchases".
- **No login credentials are required** — the app has no accounts.

**4. External services used**

The Mac App Store build uses only:
- **Apple StoreKit** — for the Pro in-app purchase (non-consumable).
- **Apple Vision** (on-device system framework) — for the optional text-selection OCR in
  Pin to Screen.

There are no third-party servers, analytics, tracking or advertising. Screenshots never
leave the device. (Paddle and a license-verification backend are used only by the
separate direct-download distribution, not by the Mac App Store build.)

**5. Regional differences**

None. Features and behavior are identical across all regions; the interface is localized
in 7 languages (English, Russian, Ukrainian, German, French, Spanish, Italian), and the
Pro price follows Apple's standard tiered pricing per region.

**6. Regulated industry / protected third-party material**

Not applicable. FodyShot does not operate in a regulated industry and contains no
protected third-party material.

**7. In-App Purchase**

A single **non-consumable** product: `com.fodylabs.shot.pro` ("FodyShot Pro"),
$29.99 tier, one-time purchase (no subscription). It unlocks: Beautify (background /
rounded border / shadow), Pin to Screen, numbered steps, and Privacy Shield
(auto-blur of sensitive data).
