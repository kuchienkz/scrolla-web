---
icon: wand-magic-sparkles
order: 2
date: 2026-10-23
category:
  - Guides
tag:
  - first-time
  - setup
---

# First Launch Setup

The **Setup Wizard** opens the first time you start Scrolla Wallpaper. This page explains each step.

The top of the screen shows which step you are on. Use **Back** to return to an earlier step. The account step has a **Skip** button.

## 1. Welcome

This screen introduces the two main parts of the app:

- **Your wallpaper library**: sort wallpapers with tags, filters and playlists.
- **Wallpaper changer**: change wallpapers on a schedule with tasks.

To use the app in another language, tap the language button. Then tap **Continue**.

![The Welcome step](/assets/images/guides/first-launch/01-welcome.png)

## 2. Permissions {#permissions}

All permissions are **optional**. If you deny them, the app still works, but some features are not available.

| Permission | What it is for |
|---|---|
| **Alarms and reminders** | Lets [Tasks](tasks.md) run at exact times in the background. Without it, scheduled tasks can run late. |
| **Precise location** | Lets the app read the name (SSID) of your Wi-Fi network. Tasks use it for Wi-Fi based triggers and conditions. |
| **Microphone** | Lets the [audio visualizer](scenes.md#audio-visualizer) react to music from any app. The app reads the sound levels your phone plays. Nothing is recorded or stored. Without it, the visualizer only reacts to video wallpapers with sound. |

Tap **Allow** on a permission card to allow it. If Android does not show a prompt, allow it on the Android settings page that opens. An allowed permission shows **Allowed. Tap to manage.**

::: tip Wi-Fi names on Android 12 and newer
To read Wi-Fi names, Android needs **Precise** location. When Android asks, select **Precise**. Also make sure **Location (GPS)** is turned on in your Quick Settings.
:::

You can change permissions later in **Settings** > **Privacy and permissions** > **Permissions**.

![The permissions step with the permission cards](/assets/images/guides/first-launch/02-permissions.png)

## 3. Choose a folder {#working-directory}

Select the folder where Scrolla keeps its settings, database and wallpaper files (the Working Directory). The **App folders** list shows the folders that are available on your device.

::: warning
App-specific folders are private to Scrolla, but **Android deletes them when you uninstall the app**. Make a [backup](backup-restore.md) before you uninstall.
:::

See [Working Directory](configurations/working-directory.md) for more information.

### Restore a backup (optional) {#restore-from-backup-optional}

On the same step you can restore an earlier offline backup:

1. Tap **Choose a ZIP backup**.
2. Select a ZIP file that you made with **Export ZIP** in an earlier installation.
3. The app checks the file. If it is valid, it shows it as **Selected backup**.

The restore runs when you finish the wizard. If the app shows **Not a Scrolla backup**, the ZIP file has no Scrolla backup in it. Choose another file.

::: info
A restore here does not bring back [Custom Repositories](custom-repositories.md). Add them again after the wizard.
:::

![The folder list and the "Restore a backup (optional)" section](/assets/images/guides/first-launch/03-working-directory.png)

## 4. Legal statements

Read each document, then tap **Accept and continue**:

1. Terms and Conditions
2. Privacy Policy
3. Privacy choices (see below). Tap **Continue** on this step.
4. Background location. This explains why the app can read your Wi-Fi name in the background. The app skips this step when you did not allow location.

### Privacy choices {#privacy-choices}

Right after the Privacy Policy, choose what the app may send:

- **Non-personalized ads**: ads are not based on your interests. Ads still show.
- **Telemetry**: **Default**, **Minimal** or **Off**. **Default** is selected. **Off** sends nothing to the developer and turns on Non-personalized ads.

See [Telemetry levels](settings.md#telemetry) for what each level sends. You can change both later in **Settings** > **Privacy and permissions**.

If you restore a backup, the choices you make here are kept.

## 5. Check your choices

This step shows a summary of your choices:

- **Folder**: the Working Directory. Tap the pencil to change it.
- **Backup to restore** (if you selected one)
- **Location access**, **Alarms and reminders** and **Microphone (audio visualizer)**: allowed or not allowed
- **Privacy choices**: your telemetry level and Non-personalized ads. Tap it to change them.
- **Legal**: scroll down and tick **I accept the terms and conditions**, **I accept the privacy policy** and, if you allowed location, **I accept the background location statement**.

**Continue** stays off until you tick every statement. If something is wrong, tap **Back** and change it.

## 6. Create an account (optional)

You can tap **Sign in with Google** to create an account. You do not need an account to use the app. Tap **Skip** to continue without one.

## 7. You're all set

The app is ready. Tap **Open the guides** to open this website, or tap **Get started** to start using the app.

Next step: [Quick Start](quick-start.md#step-2-import-wallpapers).
