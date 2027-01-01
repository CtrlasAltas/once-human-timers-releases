# Once Human Timers — Android app

**A free, unofficial Once Human timer app for Android (APK).** Track game reset times, Visional Wheel phases, recurring activities and custom countdowns with offline timers, alerts, floating windows and customizable Android home screen widgets. No ads, accounts, analytics or tracking by the app.

[Visit the project website](https://ctrlasaltas.github.io/once-human-timers-releases/) for the direct APK download, installation guide and feature overview.

## Web Timers — browser companion

[Open Web Timers](https://ctrlasaltas.github.io/once-human-timers-releases/timers/) on desktop or mobile. This separate web tool offers EU/NA and local/UTC reset schedules, the Visional Wheel, custom countdowns and target dates, a counter, built-in themes, compact or grid layouts, manual schedule sync, live progress bars, and a single compact floating window for selected timers. Sound alerts use a short built-in chime; use Test sound to check browser audio. The homepage retains its live Android feature demonstration. Website changes are independent of APK releases.

Web settings and custom timers are session-only: no preference storage, accounts, analytics, desktop notification permissions or installation are used. Keep the main timer page open for alerts; browser background throttling and pop-up rules apply. Season progress is relative to the session's starting countdown because a confirmed cycle start is not available. The Android APK remains the recommended option for reliable background alarms and offline operation.

## Download

**Latest native beta: [Download 0.3.0 Beta 7 APK](https://github.com/CtrlasAltas/once-human-timers-releases/releases/download/v0.3.0-beta7/Once_Human_Timers_0.3.0-beta7_Native_Preview.apk)** · [Release notes](https://github.com/CtrlasAltas/once-human-timers-releases/releases/tag/v0.3.0-beta7)

Beta 7 adds manual remaining-time editing for the Visional Wheel (00:00–30:00), the compact Floater home screen widget style alongside Classic, and the full custom-theme HEX/RGB slider color editor for independent widget appearances. Backup format 5 retains the new widget style and colors; versions 1–4 remain readable, but earlier apps cannot restore format 5. Automated tests, release build and signing checks passed, and the maintainer tested the signed candidate and approved public release. The native package, permanent certificate and permissions remain unchanged. Update in Settings → About or manually install the signed APK without uninstalling.

**The native Kotlin beta is the only recommended download for new users.** Earlier native preview builds are available in the [release history](https://github.com/CtrlasAltas/once-human-timers-releases/releases); use the current Beta for testing.

Testing builds may contain bugs. The native beta supports in-place updates within the native testing channel.

## What it does

- Built-in reset timers, including loot, deviation box, daily and weekly resets, medical bags, weekly vendors, Wish Box, Visional Wheel phases and an estimated Visional Season end.
- Global EU/NA reset schedules, local or UTC display, and manual schedule refresh from published announcement metadata.
- Official game news from the publisher website, categorized updates, fixes and developer news, private local bookmarks, unread state, and opt-in background refresh/news notifications with selectable 15, 30, 60, 180 or 360 minute intervals (off by default). Full articles open on their original publisher pages. Articles open by tapping their titles.
- Custom countdowns, recurring timers, a counter with a combined name/value editor and saved layouts. New custom timers appear below the clock; existing saved order is retained. Countdown actions use compact icons in both dashboard styles. Remaining-time progress bars are always visible on countdowns, independently customizable through theme colors; Visional Wheel is red while waiting and green while active by default. Counter remains unchanged.
- Floating timers over other apps, configurable opacity and font size.
- Independently styled Android home screen widgets with Classic and compact Floater styles, integrated remaining-time progress, live appearance preview, full HEX/RGB slider color picker, tap-to-customize and applicable timer controls.
- Per-layout sound and popup notification switches and alert timing; shared alert volume and custom MP3.
- Eleven borderless theme presets (including pure-black AMOLED, Terminal, Ember, Magenta, Dusty Rose and Blush Pink), arranged by color, with a custom theme editor and individual color resets.
- Personal dashboard wallpaper with a live preview, brightness, blur, unrestricted 0–100% card opacity, Fit/Fill and positioning.
- Compact list and two-column Grid dashboard styles (including square custom timer cards) in Settings → Appearance, including portrait orientation.
- Offline configuration backup and restore, using a single compressed `.ohtbackup` file without duplicating wallpaper or MP3 media.
- No ads, accounts, analytics or tracking by the app. Timers work offline.

## Screenshots

Real Android screenshots from **0.3.0 Beta 6**. Select a screenshot to view the complete original, including the full scrolling dashboard.

| Compact list | Two-column grid | Game news | Theme presets |
| :---: | :---: | :---: | :---: |
| <a href="docs/screenshots/beta6/01-dashboard-compact.webp"><img src="docs/screenshots/beta6/01-dashboard-compact.webp" height="360" alt="Compact list layout with timer progress bars, Visional Wheel, custom countdown and counter."></a> | <a href="docs/screenshots/beta6/02-dashboard-grid.webp"><img src="docs/screenshots/beta6/02-dashboard-grid.webp" height="360" alt="Two-column grid of native timer cards with progress bars and countdown controls."></a> | <a href="docs/screenshots/beta6/03-game-news.webp"><img src="docs/screenshots/beta6/03-game-news.webp" height="360" alt="Official game news list with category filters, refresh and bookmark stars."></a> | <a href="docs/screenshots/beta6/06-appearance.webp"><img src="docs/screenshots/beta6/06-appearance.webp" height="360" alt="Appearance settings with multiple theme previews, layout choices and floating window settings."></a> |

[**View all 12 screenshots in order**](SCREENSHOTS.md) · [Interactive website gallery](https://ctrlasaltas.github.io/once-human-timers-releases/#screenshots)

## Install on Android

The native preview requires Android 8.0 (API 26) or newer.

1. Open a release above and download the actual **.apk** under Assets. You do not need the source code ZIP.
2. Open the downloaded APK. If Android asks, allow installation from the browser or file manager that you used to download it. Confirm the installation.
3. Open Once Human Timers Native Preview. In Settings → Android setup, allow the permissions you need: notifications for alerts, exact alarms for scheduled reminders, and floating-window access if you want to use overlays.
4. If your device delays alerts while sleeping, review its battery optimization and background-running settings. Normal timer functionality does not require continuous internet access.

Only download the APK from this official repository. Android may show a sideloading warning because this app is distributed directly rather than through Google Play. You do not need to turn off Play Protect.

## Update the app

**Alpha 3–6 users:** install Beta 7 manually over your existing native preview (without uninstalling). Earlier updater versions may fail verification or stall.

For subsequent native testing updates, open **Settings → About → Check for update**. A new testing release is offered only for the native testing channel. Select Download update, wait for the separate verification stage, then select Install update and approve Android's installer. If installation permission is missing, use Allow app updates or Settings → Android setup → Install app updates. Return to About; the verified APK will be retained and rechecked before installation. The app verifies the APK's package, version, official signing certificate and GitHub checksum when provided. You can always download the APK manually via Releases and install it over the previous version of the same channel without uninstalling.

The app does not check for updates automatically or install silently.

## Home screen widgets

1. Open **Settings → Widgets → Add widget**, choose the saved layout, timer/counter and widget appearance style, then continue and confirm placement in your Android launcher. Alternatively add the widget through the launcher's widget picker. Multiple widgets can be added.
2. Tap anywhere on a widget to open its customization dialog directly over the home screen. The same editor is available in **Settings → Widgets**. Choose Classic or compact Floater style and background, fill, name and countdown colors (plus independent Floater fill/track), using the HEX/RGB slider picker, opacity, expanded font sizes, internal padding down to 0 dp and corner radius (0–100 dp, bounded by the widget geometry) with live preview. Save appearance changes; applicable timer actions take effect immediately. Fixed timers expose appearance only.
3. Resize using your launcher's usual long-press and resize handles, down to its smallest supported size (1 × 1 cell if supported). If your launcher has cached an earlier version's minimum dimensions, remove and re-add the widget using its saved appearance. Widget styles are independent of dashboard themes, wallpaper and floating-window settings. Changing default widget appearance affects future widgets only.
4. Each widget follows its selected timer and layout even if the timer is hidden or another dashboard layout is active. The app's active-layout alert policy is unchanged. The colored fill represents remaining time without a numeric percentage; counters and schedules with unknown durations use a neutral background. The default-enabled **Live widget updates** switch in Settings → Widgets starts a shared foreground service for running countdowns. It sends changed countdown text every second when the screen is interactive, including day-based timers, redraws progress less frequently, and pauses its ticking loop when the screen is off. Android displays a silent ongoing notification. Turn the mode off in Widgets or using the notification action to use the launcher-native countdown and scheduled refresh fallback. Device-specific battery restrictions, force-stop and Android background-start limits may interrupt live updates. Open the app to restart if needed.
5. Permanently deleting a timer or layout retires its associated widgets. Android owns physical placement/removal, so a retired widget shows a minimal long-press removal notice. Removing an Android widget preserves its saved appearance for reuse or deletion in Settings → Widgets.

## Backup & restore

Open **Settings → About → Backup & restore**. Create a backup, choose where to save the `.ohtbackup` file with Android's file picker, and keep it somewhere safe. Restore opens the file picker, validates the selected backup, and asks for confirmation before replacing your existing configuration; it does not merge settings.

- Includes custom timer definitions, timer order and visibility, saved layouts, counter names and values, global settings, themes, wallpaper adjustments, alert preferences, bookmarks, news notification preferences, widget defaults and saved widget appearances.
- Excludes running countdown progress, absolute custom date targets, old alarm history, cached news/update downloads, Android permission grants, wallpaper image bytes, MP3 bytes, launcher widget IDs, home screen placement and device-specific live widget mode. Restored duration timers are stopped, custom date targets must be set again, Visional Wheel resets and built-in timers use current schedules. Android permissions are checked separately.
- Media references and checksums enable reuse of matching accessible original files or matching private copies. If media is missing or inaccessible, the default wallpaper or sound is used, adjustments are retained and the app reports the fallback. Media chosen before Beta 3 may need to be reselected once to record the original document reference; Android may require reselection after reinstall or on another device.
- Version 5 backups include Classic/Floater widget styles and independent progress colors, in addition to the dashboard progress colors, background news interval and portable widget designs. Versions 1–4 remain supported; older app versions cannot restore version 5 backups. Existing widgets with matching restored designs remain associated when possible; missing designs retire the widgets. Re-add widgets through the launcher and reuse saved styles on another installation. Android controls physical placement.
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
- [x] Later Beta 4 physical-device testing confirmed update installation, backup and restore, timer/alert/saved-layout regression tests. Broader compatibility testing remains open.

### Beta 4 — Android home screen widgets implementation and verification

- [x] Add native Android home screen widgets for built-in/custom timers and counters from the app or Android widget picker.
- [x] Define independent widget appearances, default styles, individual background/text/progress colors, opacity, font sizes, padding, and launcher-responsive dimensions.
- [x] Use proportional remaining-time accent fill with no percentage text, neutral display for unknown durations/counters, and correct pause/repeat/reset progress calculations.
- [x] Add a dedicated Settings → Widgets page with add, default appearance, active widgets and reusable saved styles.
- [x] Reuse the compact tap-to-customize editor with live preview, color selection, per-color resets, and Save/Cancel; expose only applicable timer controls.
- [x] Keep widgets bound to their source timer and layout, independent of dashboard visibility and layout switching. Retire associated widgets on permanent deletion and display a launcher removal notice.
- [x] Use battery-conscious native countdown and coalesced widget refreshes; no new permissions, continuous service or tracking.
- [x] Extend configuration backups to portable widget designs; keep Beta 3 backup compatibility, omit launcher IDs, positions and live countdowns.
- [x] Release build and all 39 automated tests passed; signed APK verified, including matching permanent certificate, widget manifest, unchanged permissions, license assets and R8 protection.
- [x] Physical-device inspection identified countdown freezing for all home screen widgets outside the app/editor, limited minimum resize dimensions and overly sharp corners. These issues are the focus of Beta 5.

### Confirmed Beta 4 regression testing (project phone)

- [x] In-app update from an earlier native preview.
- [x] Compact and grid layouts and themes.
- [x] Offline timers, schedule sync failure, news and bookmarks.
- [x] Timer, alert, floating-window and saved-layout regression tests.
- [x] Alerts in deep sleep, battery saving, lock screen and after reboot.
- [x] Backup and restore.

These are tester-reported results for one device, not a certification of all Android devices.

### Beta 5 — widget reliability and sizing

- [x] Implement native compatibility service for live countdown text updates, including day-based timers, with a silent ongoing Android notification and no screen-off ticking or new permissions.
- [x] Allow the smallest launcher-supported dimensions, 0 dp padding, expanded text-size controls and adjustable rounded corners (live preview).
- [x] Preserve new style options in configuration backup format 3, retaining formats 1 and 2.
- [x] Remove confirmed Beta 4 categories from the in-app personal checklist.
- [x] Release build and all 43 automated tests passed; signed APK verified, including matching permanent certificate, widget service/manifest, identical permission list, license assets and R8 protection. Published as a prerelease.

### Confirmed Beta 5 device testing

- [x] Widget countdowns with app closed, screen off/on and after reboot.
- [x] Live widget service notification, battery behavior and disable/enable.
- Widget minimum resizing and background news notifications failed on the project phone; Beta 6 implements fixes pending physical-device verification.

### Beta 6 — implementation and verification

- [x] Add always-visible countdown progress in both dashboard styles, including phase-specific wheel colors and customizable theme fill/track.
- [x] Request one-cell widget placement; keep launcher-controlled resizing and independent styles.
- [x] Add opt-in background news refresh, selectable interval, last-check status and a separate notification queue.
- [x] Extend configuration backups to version 4, with backwards compatibility.
- [x] Release build and all 46 automated tests passed; signed APK verified against the permanent certificate, permissions, widget manifest, legal assets and R8 protection.

### Beta 6 physical-device verification

- [ ] Verify one-cell widget sizing on the project launcher; re-add a widget if host metadata is cached.
- [ ] Verify always-visible progress bars on every dashboard countdown in compact and grid layouts; retain controls and Counter unchanged.
- [ ] Verify red waiting / green active Visional Wheel progress and per-theme colors.
- [ ] Verify News settings background updates toggle, selectable interval and background notification delivery without opening news.

### Beta 7 — implementation and verification

- [x] Add Visional Wheel pencil editor for remaining time in both dashboard styles.
- [x] Add compact Floater widget style while retaining Classic and independent appearance preferences.
- [x] Reuse the full custom-theme RGB slider and HEX editor for widget colors.
- [x] Backup format 5 retains style and color settings; formats 1–4 remain readable.
- [x] Release build, automated tests, APK identity, permissions and permanent signature checks passed.
- [x] Maintainer tested the signed Beta 7 candidate and approved public release on 2 January 2027.

Broader device and launcher compatibility, advanced regression testing and background news delivery remain open.

### Beta testing checklist

- [ ] Install and run on different Android versions and devices.
- [ ] Widget resizing to the minimum launcher size, zero padding, text size and corner radius.
- [ ] Widget progress, pause/repeat, layout switching, independent styles and deletion.
- [ ] Widget appearance backup and restore, including earlier backups.
- [ ] Public tester feedback and critical bug review.

**Background news notification:** failed on Beta 5. Retest on Beta 6 after a new official article appears; feature remains opt-in. No personal results are transmitted automatically.

### Stable release requirements
- [ ] Successful public beta testing
- [ ] Android device compatibility testing
- [ ] Verified update compatibility and data preservation
- [ ] Resolution of all critical bugs

## Privacy and permissions

Timer data, themes, layouts, widget designs and preferences stay on your device. A selected wallpaper is copied privately into the app's local storage; it is not uploaded and requires no gallery or storage permission. The native app uses internet access for app update checks/downloads, manual schedule refresh, news refresh when the news screen is opened or refreshed, and optional configurable background news updates and notifications (off by default). Full articles, help and feedback open the original external sites, which have their own privacy practices. Local bookmarks and personal testing checklist results remain on the device. Configuration backup files are created only at your request and saved to the location you choose; media contents are excluded. The app does not automatically transmit logs, settings or personal information. Exact alarms, notifications, overlays and foreground services support the timer features. The default-enabled live widget service performs local countdown text updates when the screen is on and uses an ongoing Android notification; it can be disabled in Settings → Widgets. Android's install permission is only used for user-approved updates.

## Known limitations

Native Beta 7 passed automated tests, build, package, widget manifest, permissions, license asset, obfuscation and signing checks; the maintainer approved the tested build for release. Beta 5 live widgets and service behavior passed on the project phone. Beta 6 minimum-widget resizing, countdown progress appearance and background notification delivery still require physical-device testing. Android controls the smallest launcher footprint; existing widgets may need re-adding to refresh launcher sizing metadata. Background refresh is scheduled by Android and may be delayed by battery restrictions; notification delivery requires permission and a new official article. Date-based countdowns without a known start use a persisted observed baseline for the progress bar. Wallpaper card opacity is unrestricted; choose a value that keeps timer text readable. Season end and unconfirmed maintenance-end dates are estimates.

## License

Copyright © 2026 Aevryn. All rights reserved. Once Human Timers is free to use and proprietary. The same [software license](LICENSE) covers the native Android APK, official website and browser-based Web Timers, including the original client-side code and assets. The readable development source is maintained privately; the browser receives only the generated deployment needed to run Web Timers. Public availability of the deployed code does not grant a source-code license. See the license for permitted use, restrictions and applicable-law exceptions. You are welcome to share official download links and show the app in screenshots, reviews, videos and streams. Unauthorized redistribution, repackaging and reuse of proprietary project code or assets are not permitted, subject to applicable law. Third-party licenses and publisher rights remain unaffected. The exact [Beta 7 runtime dependency licenses and notices](THIRD_PARTY_NOTICES.txt) are also bundled offline in Settings → About.

## Disclaimer

This is an unofficial fan-made companion, not affiliated with or endorsed by Once Human or its publisher. It does not modify the game or interact with game files or accounts.

This public repository is for APK distribution, release notes, installation instructions, feedback, official-announcement schedule metadata and the deployed website/Web Timers. Readable Android and website source code is maintained in a separate private repository. The website distribution contains no source maps or private development files.
