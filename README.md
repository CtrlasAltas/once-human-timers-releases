# Once Human Timers

**An independent, unofficial Android companion for Once Human.** A lightweight, offline-first timer app that helps you keep track of game resets, recurring activities and your own countdowns.

## Download

**Latest native testing build: [Download 0.3.0 Alpha 11 APK](https://github.com/CtrlasAltas/once-human-timers-releases/releases/download/v0.3.0-alpha11/Once_Human_Timers_0.3.0-alpha11_Native_Preview.apk)** · [Release notes](https://github.com/CtrlasAltas/once-human-timers-releases/releases/tag/v0.3.0-alpha11)

Alpha 11 addresses the temporary Android setup panel during recurring-timer startup, moves news bookmarks to the header, enlarges category buttons, simplifies the beta-readiness checklist to the five outstanding tests and prevents the Counter title from splitting mid-word. The custom timer controls were approved on a physical phone in Alpha 10 and remain unchanged. Alpha 10 users can update from Settings → About or manually install the signed APK without uninstalling.

| Channel | For | Download |
| --- | --- | --- |
| Native testing (Alpha/Beta) | Testers who want to try the latest native Android features and report bugs | [Testing releases (marked Pre-release)](https://github.com/CtrlasAltas/once-human-timers-releases/releases) |
| Stable | Players who prefer the established build | [Latest stable APK](https://github.com/CtrlasAltas/once-human-timers-releases/releases/latest) |

The native testing app installs separately from the stable app, so you can keep both. Testing builds may contain bugs and their settings are separate. No migration from the stable app is performed yet.

## What it does

- Built-in reset timers, including loot, deviation box, daily and weekly resets, medical bags, weekly vendors, Wish Box, Visional Wheel phases and an estimated Visional Season end.
- Global EU/NA reset schedules, local or UTC display, and manual schedule refresh from published announcement metadata.
- Official game news from the publisher website, categorized updates, fixes and developer news, private local bookmarks, unread state, and optional news notifications (off by default). Full articles open on their original publisher pages. Articles open by tapping their titles.
- Custom countdowns, recurring timers, a renameable counter and saved layouts. New custom timers appear below the clock; existing saved order is retained. Countdown actions use compact icons in both dashboard styles.
- Floating timers over other apps, configurable opacity and font size.
- Per-layout sound and popup notification switches and alert timing; shared alert volume and custom MP3.
- Eleven borderless theme presets (including pure-black AMOLED, Terminal, Ember, Magenta, Dusty Rose and Blush Pink), arranged by color, with a custom theme editor and individual color resets.
- Personal dashboard wallpaper with a live preview, brightness, blur, unrestricted 0–100% card opacity, Fit/Fill and positioning.
- Compact list and two-column Grid dashboard styles (including square custom timer cards) in Settings → Timers & layouts, including portrait orientation.
- No ads, accounts, analytics or tracking by the app. Timers work offline.

## Install on Android

The native preview requires Android 8.0 (API 26) or newer.

1. Open a release above and download the actual **.apk** under Assets. You do not need the source code ZIP.
2. Open the downloaded APK. If Android asks, allow installation from the browser or file manager that you used to download it. Confirm the installation.
3. Open Once Human Timers Native Preview. In Settings → Android setup, allow the permissions you need: notifications for alerts, exact alarms for scheduled reminders, and floating-window access if you want to use overlays.
4. If your device delays alerts while sleeping, review its battery optimization and background-running settings. Normal timer functionality does not require continuous internet access.

Only download the APK from this official repository. Android may show a sideloading warning because this app is distributed directly rather than through Google Play. You do not need to turn off Play Protect.

## Update the app

**Alpha 3–6 users:** install Alpha 11 manually over your existing native preview (without uninstalling). Earlier updater versions may fail verification or stall.

For subsequent native testing updates, open **Settings → About → Check for update**. A new testing release is offered only for the native testing channel. Select Download update, wait for the separate verification stage, then select Install update and approve Android's installer. If installation permission is missing, use Allow app updates or Settings → Android setup → Install app updates. Return to About; the verified APK will be retained and rechecked before installation. The app verifies the APK's package, version, official signing certificate and GitHub checksum when provided. You can always download the APK manually via Releases and install it over the previous version of the same channel without uninstalling.

Stable builds use their own update channel. Never try to replace the native preview with the stable APK. The app does not check for updates automatically or install silently.

## Feedback & testing

[Report a bug or suggest a feature](https://github.com/CtrlasAltas/once-human-timers-releases/issues/new/choose). You can also open this link from **Settings → About → Send feedback** in the native testing app.

Please include the app version (shown in About), Android version, device model, steps to reproduce the issue, expected behavior, and relevant screenshots if available. Reports are public and require a GitHub account. Do not include account details, personal information or private screenshots. 

## Development & testing

We are currently in **Alpha**. Alpha is for feature development and refinement; beta starts when the core app is feature-complete and reliable on physical devices, with no known critical bugs. Stable release comes after public beta and verified migration from the original stable app.

**Settings → About → Development & testing** displays the project total and only the five outstanding beta tests. Testers can tick individual items locally for their installed version; this does not change this project-wide checklist or upload results. The complete project testing history remains below. Please report problems through GitHub issues with version, phone model, Android version and steps to reproduce.

### Confirmed milestones
- [x] Native Android migration
- [x] Permanent APK signing
- [x] Public APK distribution
- [x] In-app updater confirmed (Alpha 7 → Alpha 8)

### Beta readiness

**Project progress: 12/17 tests confirmed on a physical Android device in Alpha 9 (71%).** This records actual project testing, not certification for every Android device. In Alpha 10, the custom countdown controls, icon sizing and grid ergonomics were approved by the project tester. A transient Android setup panel during short recurring timer startup was reported; Alpha 11 implements a targeted fix, pending physical-device verification. New builds require regression testing; the remaining unchecked items must be verified before beta.

**Interface & appearance**
- [ ] Finalized application interface and settings navigation
- [x] Portrait and landscape grid layouts
- [x] Themes, custom colors and wallpaper
- [x] Live sliders and independent floating-window opacity

**Timer reliability**
- [ ] Automatic Visional Wheel phase switching
- [x] Background alerts and locked-screen notifications
- [x] Timer recovery after device restart
- [x] Custom and recurring timers
- [x] Floating timers over other apps
- [x] EU/NA reset calculations and local/UTC display

**Settings & persistence**
- [ ] Saved layouts, timer order and visibility
- [x] Preferences and timer state retained after restart/update
- [ ] Custom alert sounds and per-layout alert switches

**Connectivity & privacy**
- [x] Full offline timer functionality
- [ ] Schedule sync and connection failure handling
- [x] Official news refresh
- [x] Bookmark persistence

**Project gate:** no known critical bugs before beta. Automated tests and APK signing checks do not replace physical-device testing.

### Stable release requirements
- [ ] Successful public beta testing
- [ ] Android device compatibility testing
- [ ] Verified migration from stable 0.2.7
- [ ] Resolution of all critical bugs

## Privacy and permissions

Timer data, themes, layouts and preferences stay on your device. A selected wallpaper is copied privately into the app's local storage; it is not uploaded and requires no gallery or storage permission. The native app uses internet access for app update checks/downloads, manual schedule refresh, news refresh when the news screen is opened or refreshed, and optional background news notifications (off by default). Full articles, help and feedback open the original external sites, which have their own privacy practices. Local bookmarks and personal testing checklist results remain on the device. The app does not automatically transmit logs, settings or personal information. Exact alarms, notifications, overlays and foreground services support the timer features. Android's install permission is only used for user-approved updates.

## Known limitations

Native builds are under active development and have not yet been verified across all Android phones. Device-specific battery restrictions, alarms after deep sleep and custom overlays need real-device testing. Wallpaper card opacity is unrestricted; choose a value that keeps your timer text readable. The in-app updater and 12 beta-readiness items were confirmed on a physical Android phone by Alpha 9. The six custom timer controls were approved in Alpha 10; Alpha 11 startup behavior, news navigation and Counter title layout require physical-device regression testing, and other devices still need compatibility testing. Schedule refresh and optional news notifications also need physical-device testing. Season end and unconfirmed maintenance-end dates are estimates. The native preview is not a replacement for the established stable installation yet.

## Disclaimer

This is an unofficial fan-made companion, not affiliated with or endorsed by Once Human or its publisher. It does not modify the game or interact with game files or accounts.

This public repository is for APK distribution, release notes, installation instructions, feedback and official-announcement schedule metadata. Application source code is maintained in a separate private repository.
