# The Android app

The APK is the same page as the website, packed into a small native app with [Capacitor](https://capacitorjs.com) 9.
Everything is inside the APK, so it opens instantly and plays with no connection at all.

## Installing

1. On the phone, open https://umbrit.github.io/turnaround/turnaround.apk (or pick a version on the Releases page).
2. Open the downloaded file. If the phone asks, allow your browser to install apps.
3. Play Protect may say it doesn't recognise the developer, because the app isn't from the Play Store: choose
   **More details**, then **Install anyway**.

The website can also be installed instead: in Chrome, Settings > Get the app (or the browser's own Install option).
Each keeps its own saved games.

## Updates

Players never have to reinstall for a normal release. There are two kinds of update.

**Live updates (nearly every release).** Every release also publishes the app's page under `/app/` on the website,
and `version.json` lists each file with its SHA-256. When the app opens (and when you come back to it after a few
hours) `web/platform.js` reads `version.json`; if the page is newer than the one running, the native side
(`LiveUpdatePlugin.java`) downloads the files, checks every hash and size, and keeps them in the app's own storage.
Capacitor then serves that copy instead of the one inside the APK, from the next start, or when you return to the app
after being away, or at once from Settings ("Version x is ready"). Games, fixes and new days all arrive this way, with
no install and nothing to tap. Offline, or with the website unreachable, the app simply plays the copy it has.
Safety: a live page must tell the native side it drew its first screen (`LiveUpdate.ok()`); one that fails to do that
three starts in a row is deleted and the page inside the APK comes back, and that build is never downloaded again.
A newly installed APK always starts from its own page.

**App updates (only when the native side changes).** `package.json` `turnaround.nativeApi` says which native side a
page needs, and `NATIVE_API` in `LiveUpdatePlugin.java` is what the installed APK offers. When a release raises
`nativeApi` (a new plugin, permission or Android setting), installed apps see that the new page needs a newer app:
they don't take the live update, and Settings shows **Get version …**, a plain link to the APK on the website. The
app never installs anything itself: it has no install permission (Play Protect flagged the earlier in-app installer),
so the player opens the downloaded file as usual. A newer APK that isn't required is still offered quietly in Settings. Installing over the old app keeps the games, as long as both are signed with the same key
(below). Raise `nativeApi` in both places together, and rarely: every raise means one manual install for every player.

Apps made before live updates existed (v1.0.9 and older) only show the old "Get version" download link, once. After
that one manual install they update by themselves.

Android doesn't allow a sideloaded app to replace itself with no confirmation at all. The one route that is fully
automatic is the Play Store (a one-time $25 developer fee, plus Google's identity checks and a short review); the
website already works as the app too, for anyone who prefers that.

### Updating without opening the website

Android doesn't let a sideloaded app replace itself silently (only the Play Store can), so the in-app notice is the
manual route. To get updates automatically with no Play Store, install the free, open-source
[Obtainium](https://github.com/ImranR98/Obtainium) app once, then add this repository to it:

1. In Obtainium, tap **Add app** and paste `https://github.com/Umbrit/turnaround`.
2. Under the app's settings, leave the defaults (it reads the APK from the latest release).
3. Obtainium now checks in the background and offers each new release as a one-tap update; the app keeps its games
   because every release is signed with the same key.

The other route is the Play Store (a one-off developer fee): it would update the app itself, but needs an app bundle
and a store listing, which this project doesn't have yet.

## What the app adds to the page

`web/platform.js`, only when it runs inside the app:

- the launch screen stays until the first screen is drawn;
- the back button closes a sheet, then leaves a game for Today, then puts the app away;
- copying a result goes through the native clipboard;
- the update checks and the in-app app update above.

Native side (`android/app/src/main`): the icon (adaptive, with a themed version for Android 13 and later), the yellow
launch screen (dark at night), light and dark themes that follow the phone, edge to edge with safe areas handled by
Capacitor's SystemBars, and phones kept upright (`MainActivity`), because every screen is laid out for a phone held
that way. Tablets turn freely.

The game runs in the phone's Android System WebView, which needs to be version 88 or later (`android.minWebViewVersion`
in `capacitor.config.json`): the code uses ES2020 and the layout uses flex `gap`, `inset` and `aspect-ratio`. On an
older WebView the app shows `web/update-webview.html` (a link to update it on Google Play, or to play in the browser)
instead of a blank screen. Raise the number if the game starts to need something newer.

## Signing (one-time setup)

Android only installs an update over an app signed with the same key, so every release is signed with one key:

1. In the repo, **Settings > Secrets and variables > Actions > New repository secret**. Name:
   `ANDROID_SIGNING_PASSPHRASE`. Value: a long random password (at least 20 characters). Save it in a password
   manager too: GitHub never shows it again.
2. The next release makes the signing key, locks it with that passphrase and saves it in the repo as
   `android/signing/release.p12.enc` (the commit says "Save the Android signing key"). Every later release unlocks it.

Never change the passphrase or delete that file once the app is out: a new key means people must uninstall the app,
and lose its saved games, before a new version will install. Without the secret, releases still publish the website and
skip the APK, with a warning on the run. If the secret is changed by mistake, the release stops with "Wrong signing
passphrase" instead of making a new key: set the secret back to the passphrase the key was made with.

To sign by hand: `openssl enc -d -aes-256-cbc -md sha256 -pbkdf2 -iter 600000 -in android/signing/release.p12.enc -out release.p12`,
then build with `TURNAROUND_KEYSTORE=release.p12 TURNAROUND_KEYSTORE_PASSWORD=<passphrase>`. The key alias is `turnaround`.

## Building it yourself

You need Node 24, JDK 21 and the Android SDK (or Android Studio).

```sh
npm ci
npm run android:build        # test APK: android/app/build/outputs/apk/debug/
npx cap open android         # or open it in Android Studio
```

`npm run build` must run before `npx cap sync android`, which copies `www/` into the project. Don't edit
`android/app/src/main/assets/public`: it's replaced on every sync.

## The Play Store, later

Publishing on Google Play needs a developer account (a one-off $25). Build an app bundle with
`./gradlew bundleRelease` (same signing setup) and enrol in Play App Signing; this key then becomes the upload key.

## Daily reminder

`ReminderPlugin.java` keeps one notification a day (Settings > Reminder, off until the player turns it on). The page (`web/platform.js`) tells it the next time and the words: tomorrow when today's case is already played, with the streak in the text. Each firing sets the next one for the same time tomorrow; a restart or app update sets it again (`Boot`). It uses an inexact alarm, so no special permission; Android 13 and later ask once to allow notifications. Older APKs do not have the plugin, so the row simply does not show. `scripts/android-smoke.js` checks it on the emulator.

## Home-screen widget

`WidgetPlugin.java` (the plugin and, inside it, the widget `Provider`) draws a 3x1 widget: today's Daily Case done or not played, and the streak. The page (`web/platform.js`) tells it `{ day, played, streak }` on start, on coming back, when the app is put away and every minute while open; the widget keeps that note and checks it against the clock itself, so it flips to "not played" at midnight and drops the streak after a missed day without the app running (it redraws on the date change, and at least every 30 minutes). Tapping it opens the app. Settings > Widget asks the launcher to add it (Android 8+; else it says how to add it by hand). Feature-detected like the reminder, so older APKs just don't show the row and `nativeApi` is not raised. `scripts/android-smoke.js` checks the wording.
