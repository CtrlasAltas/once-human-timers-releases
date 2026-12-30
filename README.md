# Once Human Timers

**An independent, unofficial Android companion for Once Human.** A lightweight, offline-first timer app that helps you keep track of game resets, recurring activities and your own countdowns.

## Download

**Latest native beta: [Download 0.3.0 Beta 3 APK](https://github.com/CtrlasAltas/once-human-timers-releases/releases/download/v0.3.0-beta3/Once_Human_Timers_0.3.0-beta3_Native_Preview.apk)** · [Release notes](https://github.com/CtrlasAltas/once-human-timers-releases/releases/tag/v0.3.0-beta3)

Beta 3 continues public testing after the 17 Alpha readiness tests passed on a physical Android device. It adds lightweight configuration backups, a combined counter editor and improved settings navigation. Explicit UTC labels, proprietary freeware licensing, offline third-party notices and R8 code obfuscation are retained. The native package, permanent signing certificate and Android permissions are unchanged. Existing native preview users can update from Settings → About or manually install the signed APK without uninstalling. Please report installation or compatibility problems.

**The native Kotlin beta is the only recommended download for new users.** Earlier native preview builds are available in the [release history](https://github.com/CtrlasAltas/once-human-timers-releases/releases); use the current Beta for testing.

Testing builds may contain bugs. The native beta supports in-place updates within the native testing channel.

## What it does

- Built-in reset timers, including loot, deviation box, daily and weekly resets, medical bags, weekly vendors, Wish Box, Visional Wheel phases and an estimated Visional Season end.
- Global EU/NA reset schedules, local or UTC display, and manual schedule refresh from published announcement metadata.
- Official game news from the publisher website, categorized updates, fixes and developer news, private local bookmarks, unread state, and optional news notifications (off by default). Full articles open on their original publisher pages. Articles open by tapping their titles.
- Custom countdowns, recurring timers, a counter with a combined name/value editor and saved layouts. New custom timers appear below the clock; existing saved order is retained. Countdown actions use compact icons in both dashboard styles.
- Floating timers over other apps, configurable opacity and font size.
- Per-layout sound and popup notification switches and alert timing; shared alert volume and custom MP3.
- Eleven borderless theme presets (including pure-black AMOLED, Terminal, Ember, Magenta, Dusty Rose and Blush Pink), arranged by color, with a custom theme editor and individual color resets.
- Personal dashboard wallpaper with a live preview, brightness, blur, unrestricted 0–100% card opacity, Fit/Fill and positioning.
- Compact list and two-column Grid dashboard styles (including square custom timer cards) in Settings → Appearance, including portrait orientation.
- Offline configuration backup and restore, using a single compressed `.ohtbackup` file without duplicating wallpaper or MP3 media.
- No ads, accounts, analytics or tracking by the app. Timers work offline.

## Install on Android

The native preview requires Android 8.0 (API 26) or newer.

1. Open a release above and download the actual **.apk** under Assets. You do not need the source code ZIP.
2. Open the downloaded APK. If Android asks, allow installation from the browser or file manager that you used to download it. Confirm the installation.
3. Open Once Human Timers Native Preview. In Settings → Android setup, allow the permissions you need: notifications for alerts, exact alarms for scheduled reminders, and floating-window access if you want to use overlays.
4. If your device delays alerts while sleeping, review its battery optimization and background-running settings. Normal timer functionality does not require continuous internet access.

Only download the APK from this official repository. Android may show a sideloading warning because this app is distributed directly rather than through Google Play. You do not need to turn off Play Protect.

## Update the app

**Alpha 3–6 users:** install Beta 3 manually over your existing native preview (without uninstalling). Earlier updater versions may fail verification or stall.

For subsequent native testing updates, open **Settings → About → Check for update**. A new testing release is offered only for the native testing channel. Select Download update, wait for the separate verification stage, then select Install update and approve Android's installer. If installation permission is missing, use Allow app updates or Settings → Android setup → Install app updates. Return to About; the verified APK will be retained and rechecked before installation. The app verifies the APK's package, version, official signing certificate and GitHub checksum when provided. You can always download the APK manually via Releases and install it over the previous version of the same channel without uninstalling.

The app does not check for updates automatically or install silently.

## Backup & restore

Open **Settings → About → Backup & restore**. Create a backup, choose where to save the `.ohtbackup` file with Android's file picker, and keep it somewhere safe. Restore opens the file picker, validates the selected backup, and asks for confirmation before replacing your existing configuration; it does not merge settings.

- Includes custom timer definitions, timer order and visibility, saved layouts, counter names and values, global settings, themes, wallpaper adjustments, alert preferences, bookmarks and news notification preferences.
- Excludes running countdown progress, absolute custom date targets, old alarm history, cached news/update downloads, Android permission grants, wallpaper image bytes and MP3 bytes. Restored duration timers are stopped, custom date targets must be set again, Visional Wheel resets and built-in timers use current schedules. Android permissions are checked separately.
- Media references and checksums enable reuse of matching accessible original files or matching private copies. If media is missing or inaccessible, the default wallpaper or sound is used, adjustments are retained and the app reports the fallback. Media chosen before Beta 3 may need to be reselected once to record the original document reference; Android may require reselection after reinstall or on another device.
- Backups are versioned, compressed and checksummed. Corrupt or unsupported files are rejected before configuration is changed. No additional storage permission, internet access or automatic cloud upload is required. Backups can contain filenames, bookmarks and preferences; keep them private.

## Feedback & testing

[Report a bug or suggest a feature](https://github.com/CtrlasAltas/once-human-timers-releases/issues/new/choose). You can also open this link from **Settings → About → Send feedback** in the native testing app.

Please include the app version (shown in About), Android version, device model, steps to reproduce the issue, expected behavior, and relevant screenshots if available. Reports are public and require a GitHub account. Do not include account details, personal information or private screenshots. 

## Development & testing

We are currently in **Beta**. Alpha development and the 17 core physical-device readiness tests are complete. Beta focuses on public feedback, Android compatibility and regression testing, before a stable release.

**Settings → About → Development & testing** shows the completed Alpha milestone and a new Beta testing checklist. Testers can tick individual items locally for their installed version; this does not change this project-wide checklist or upload results. Please report problems through GitHub issues with version, phone model, Android version and steps to reproduce.

### Confirmed milestones
- [x] Native Android migration
- [x] Permanent APK signing
- [x] Public APK distribution
- [x] In-app updater confirmed (Alpha 7 → Alpha 8)

### Completed Alpha readiness

**17/17 tests confirmed (100%)** on the project tester's physical Android device: 12 on Alpha 9 and the remaining five on Alpha 11. The Alpha 10 custom timer control inspection and Alpha 11 recurring-timer setup-panel fix also passed. Schedule synchronization failure handling passed. These results do not certify every device.

**Interface & appearance**
- [x] Finalized application interface and settings navigation
- [x] Portrait and landscape grid layouts
- [x] Themes, custom colors and wallpaper
- [x] Live sliders and independent floating-window opacity

**Timer reliability**
- [x] Automatic Visional Wheel phase switching
- [x] Background alerts and locked-screen notifications
- [x] Timer recovery after device restart
- [x] Custom and recurring timers
- [x] Floating timers over other apps
- [x] EU/NA reset calculations and local/UTC display

**Settings & persistence**
- [x] Saved layouts, timer order and visibility
- [x] Preferences and timer state retained after restart/update
- [x] Custom alert sounds and per-layout alert switches

**Connectivity & privacy**
- [x] Full offline timer functionality
- [x] Schedule sync and connection failure handling
- [x] Official news refresh
- [x] Bookmark persistence

**Alpha exit:** all 17 readiness tests passed; no known blocking bugs reported. Automated tests and APK signing checks do not replace physical-device testing.

### Beta 3 — implementation and verification

- [x] Remove obsolete migration requirements from About.
- [x] Move Dashboard style to the top of Appearance, preserving existing preferences.
- [x] Add Backup & restore above App updates: one lightweight configuration-only file; media references rather than duplicate images or MP3 files.
- [x] Validate backup version, checksum and contents; require replacement confirmation; restore timer definitions without live countdown progress; reschedule alarms and use default media if references cannot be restored.
- [x] Combine counter name and numeric value editing through the existing pencil icon, preserving its other controls.
- [x] Automated build and 32 tests passed; signed APK verified, including matching official certificate, unchanged permissions, license assets and R8 protection.
- [ ] Physical-device verification of Beta 3, including update installation, backup and restore, media fallback, counter editing, timer rescheduling and layout regression tests.

### Next release — planned Android home screen widgets

- [ ] Add native Android home screen widgets for any built-in or custom timer and counter; allow users to select the timer and add multiple widgets from the Android widget picker or the app.
- [ ] Default widget appearance follows our dashboard card design, with an independent widget color scheme that is not changed by the dashboard theme, wallpaper, or floating-window settings.
- [ ] Use the widget's customizable accent fill as an integrated countdown progress bar: fill the available width at 100% time remaining, decrease proportionally toward 0% as the timer runs, and refill on reset/restart or the next recurring cycle. Keep the timer text readable over both filled and unfilled areas. Show only the timer name and remaining time; no numeric percentage label or separate progress caption is needed. Derive progress from the timer's actual duration or known schedule interval; use a neutral display for counters or timers without a meaningful duration rather than showing invented percentages. Refresh the fill in a battery-conscious manner and test paused, expired and recurring states.
- [ ] Support individual widget customization: background, text and accent colors, background opacity, text size, internal padding, and layout that adapts to launcher-supported widget resizing.
- [ ] Add a dedicated Settings → Widgets section (alongside Appearance, Timers, Android and About), maintaining compact navigation. Include Add widget, Default appearance for new instances and an active-widget list with individual pencil/edit controls. Changing defaults affects only new widgets; editing one instance never changes other widgets, dashboard or floating-window appearance.
- [ ] Reuse the same compact widget customization editor from Settings → Widgets and a single tap anywhere on a home screen widget (not the main dashboard). Include live preview, color selection, reset-to-default controls and Save/Cancel, using the app's own design.
- [ ] Keep home screen widgets independent of dashboard visibility and active saved layout: hiding a timer or switching layouts must not remove or rebind an existing widget. Keep each widget linked to its selected timer. Permanently deleting a timer must retire every associated widget, stop its updates and remove it from active-widget management (no automatic reassignment). Android launchers own widget placement/removal; where the launcher cannot remove an individual widget programmatically, show a minimal deleted-timer notice instructing the user to remove it with a long press. Test this behavior without affecting other widgets.
- [ ] Keep the widget surface display-only (timer name, remaining time and visual progress, with no control buttons). Its tap-to-customize dialog should include applicable existing timer actions/settings alongside appearance controls (for example adjustable countdowns and Visional Wheel phase controls; counters may expose their name/value editor). Fixed-schedule timers without adjustable values show only appearance controls, never artificial timer actions. Changes act on the same underlying timer state, not a separate countdown.
- [ ] Keep the widget synchronized with its associated timer and current schedule, even when the main app is closed, using battery-conscious native Android widget updates. Preserve offline operation and avoid additional tracking or unnecessary permissions.
- [ ] Verify widget addition, multiple instances, independent appearance, direct tap-to-customize behavior, resizing, persistence after restart and app update, timer changes, removal and missing/deleted timers across supported Android versions and launchers. Evaluate how to preserve widget appearance preferences in configuration backups while respecting Android's launcher-owned widget placement.

These features are planned, not yet available in Beta 3.

### Beta testing checklist

- [ ] Install and run on different Android versions and devices
- [ ] In-app update from an earlier native preview, preserving timers and preferences
- [ ] Timer, alert, floating-window and saved-layout regression tests
- [ ] Alerts in deep sleep, battery saving, lock screen and after reboot
- [ ] Compact and grid layouts, themes, wallpaper and font scaling
- [ ] Offline timers, schedule sync failure, news and bookmarks
- [ ] Public tester feedback and critical bug review
- [ ] Backup and restore, media fallback, and combined counter editor

**Deferred, optional:** background game news notification when a new article appears. This test has not passed yet and does not block the public beta. No personal results are transmitted automatically.

### Stable release requirements
- [ ] Successful public beta testing
- [ ] Android device compatibility testing
- [ ] Verified update compatibility and data preservation
- [ ] Resolution of all critical bugs

## Privacy and permissions

Timer data, themes, layouts and preferences stay on your device. A selected wallpaper is copied privately into the app's local storage; it is not uploaded and requires no gallery or storage permission. The native app uses internet access for app update checks/downloads, manual schedule refresh, news refresh when the news screen is opened or refreshed, and optional background news notifications (off by default). Full articles, help and feedback open the original external sites, which have their own privacy practices. Local bookmarks and personal testing checklist results remain on the device. Configuration backup files are created only at your request and saved to the location you choose; media contents are excluded. The app does not automatically transmit logs, settings or personal information. Exact alarms, notifications, overlays and foreground services support the timer features. Android's install permission is only used for user-approved updates.

## Known limitations

Native Beta 3 has passed 32 automated tests, build, package, permission, license asset, obfuscation and signing checks, but has not yet been verified across different Android phones. Device-specific battery restrictions, alarms after deep sleep and custom overlays need broader testing. Wallpaper card opacity is unrestricted; choose a value that keeps your timer text readable. The in-app updater was verified from Alpha 7 to Alpha 8 and Alpha readiness tests are complete, but Beta 3 installation and upgrade are pending physical-device verification. Please also verify timer, alert, overlay, settings and news behavior after installing the obfuscated APK. Optional background news notifications remain untested. Season end and unconfirmed maintenance-end dates are estimates.

## License

Copyright © 2026 Aevryn. All rights reserved. Once Human Timers is free to use and proprietary (closed source). See the [software license](LICENSE) for permitted use and restrictions. You are welcome to share official download links and show the app in screenshots, reviews, videos and streams. Unauthorized redistribution, repackaging and reuse of proprietary project code or assets are not permitted, subject to applicable law. Third-party licenses and publisher rights remain unaffected. The exact [Beta 3 runtime dependency licenses and notices](THIRD_PARTY_NOTICES.txt) are also bundled offline in Settings → About.

## Disclaimer

This is an unofficial fan-made companion, not affiliated with or endorsed by Once Human or its publisher. It does not modify the game or interact with game files or accounts.

This public repository is for APK distribution, release notes, installation instructions, feedback and official-announcement schedule metadata. Application source code is maintained in a separate private repository.
