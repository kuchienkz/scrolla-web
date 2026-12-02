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

The **Setup** opens the first time you start Scrolla Wallpaper. This page explains each step.

Use **Back** to return to an earlier step. Some steps have a **Skip** button.

## 1. Welcome

This screen introduces the two main parts of the app:

- **Your wallpaper library**: organize wallpapers with tags, filters and playlists.
- **Wallpaper changer**: change wallpapers automatically with scheduled tasks.

Tap **Get started**.

::: details 🖼️ Screenshot placeholder: `first-launch/01-welcome.png`
The Welcome step.
:::

## 2. Permissions {#permissions}

All permissions are **optional**. If you deny them, the app still works, but some features are not available.

| Permission | What it is for |
|---|---|
| **Alarms and reminders** | Lets [Tasks](tasks.md) run at exact times in the background. Without it, scheduled tasks can run late. |
| **Precise location** | Lets the app read the name (SSID) of your Wi-Fi network. Tasks use it for Wi-Fi based triggers and conditions. |
| **Microphone** | Lets the [audio visualizer](scenes.md#audio-visualizer) react to music from any app. The app reads the sound levels your phone plays. Nothing is recorded or stored. Without it, the visualizer only reacts to video wallpapers with sound. |

Tap **Allow** next to a permission to allow it. If Android does not show a prompt, tap **Open app settings** and allow it there.

::: tip Wi-Fi names on Android 12 and newer
To read Wi-Fi names, Android needs **Precise** location. When Android asks, select **Precise**. Also make sure **Location (GPS)** is turned on in your Quick Settings.
:::

You can change permissions later in **Settings** > **Privacy and permissions** > **Permissions**.

::: details 🖼️ Screenshot placeholder: `first-launch/02-permissions.png`
The permissions step with the permission cards.
:::

## 3. Working Directory {#working-directory}

Select the folder where Scrolla keeps its settings, database and wallpaper files. The list shows the folders that are available on your device.

::: warning
App-specific folders are private to Scrolla, but **Android deletes them when you uninstall the app**. Make a [backup](backup-restore.md) before you uninstall.
:::

See [Working Directory](configurations/working-directory.md) for more information.

### Restore from Backup (optional)

On the same step you can restore an earlier offline backup:

1. Tap **Choose a ZIP backup**.
2. Select a ZIP file that you made with **Save ZIP** in an earlier installation.
3. The app checks the file. If it is valid, it shows it as **Selected backup**.

The restore runs when you finish the wizard. If the app shows **Not a Scrolla backup**, the ZIP file is not a Scrolla backup.

::: info
A restore here does not bring back [Custom Repositories](custom-repositories.md). Add them again after the wizard.
:::

::: details 🖼️ Screenshot placeholder: `first-launch/03-working-directory.png`
The working directory list and the "Restore from Backup (Optional)" section.
:::

## 4. Legal statements

Read each document, then tap **Accept and continue**:

1. Terms and Conditions
2. Privacy Policy
3. Privacy Choices (see below)
4. Background Location Access (Usage Statement & Rationale). This explains why the app can read your Wi-Fi name in the background.

### Privacy Choices {#privacy-choices}

Right after the Privacy Policy, choose what the app may send:

- **Non-personalized ads**: ads are not based on your interests. Ads still show.
- **Telemetry**: **Default**, **Minimal** or **Off**. **Default** is selected. **Off** sends nothing to the developer and turns on Non-personalized Ads.

See [Telemetry levels](settings.md#telemetry) for what each level sends. You can change both later in **Settings** > **Privacy and permissions**.

If you restore a backup, the choices you make here are kept.

## 5. Review Configurations

This step shows a summary of your choices:

- Working Directory Path
- Backup File to Restore (if you selected one)
- Location Access, Alarms & Reminders and Microphone (Audio Visualizer) status
- Privacy Choices: your telemetry level and Non-personalized Ads. Tap it to change them.
- Legal statements that you accepted

If something is wrong, tap **Back** and change it.

## 6. Account Registration (optional)

You can register with a Google Account. You do not need an account to use the app. Tap **Skip** to continue without one.

## 7. Setup Completed

The app is ready. Tap **Open the guides** to open this website, or tap **Continue** to start using the app.

Next step: [Quick Start](quick-start.md#step-2-import-wallpapers).
