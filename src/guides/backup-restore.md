---
icon: box-archive
order: 18
date: 2026-12-24
category:
  - Guides
tag:
  - backup
  - restore
---

# Backup & Restore

Make a backup before you uninstall the app, reset your phone or move to a new phone.

Go to **Settings** > **Cloud and storage** > **Backup and restore**. There are two kinds of backup:

| | Cloud backup | Offline backup (ZIP) |
|---|---|---|
| **Where** | Your connected Google Drive | A ZIP file on your device |
| **Wallpapers on this phone** | Those used by playlists are uploaded to the drive | Included, with their files |
| **Subscribed cloud wallpapers** | As links; they download again from their drive | As links; they download again from their drive |
| **Playlists, tasks, alarms, settings, scenes, themes** | Included | Included |
| **Avatars, sounds, shimeji, cut-ins** | Included, with their files | Included, with their files |
| **Size** | Small | Can be very big |
| **Automatic** | No | No |

::: details 🖼️ Screenshot placeholder: `backup/01-backup-restore-page.png`
The Backup & Restore page with the Cloud and Offline (ZIP) sections.
:::

## What is in a backup

- Your playlists (with their folders and in-playlist changes), tasks, profiles and settings.
- Your [scenes](scenes.md), custom [themes](themes.md) and [Custom Repositories](custom-repositories.md) (without their keys).
- **Wallpapers on this phone**: the files, tags, settings and wallpaper scene.
- Your [avatar](avatars.md) models and motions that you imported, your motion sets, and the settings of the **Try motions** page.
- Your [alarms](alarms.md) with their looks, and your imported sounds.
- Your [shimeji](shimeji.md) and [cut-ins](cut-ins.md), with their images and sounds.
- The pictures of your custom [themes](themes.md).
- **Subscribed wallpapers**: only a link to the cloud file. When you restore, they download again from their drive.

Not in a backup:

- Temporary (Ephemeral) wallpapers of Dynamic Playlists. The playlists download them again.
- **Device overrides** of cloud wallpapers. See [Cloud Storage](cloud-storage.md#backups).
- The keys of Custom Repositories, and the downloads of the cloud cache.
- **Audio sync calibration** of the visualizer. The delay depends on the phone and its audio hardware, so calibrate again on a new phone. See [Calibrate audio sync](scenes.md#calibrate-audio-sync).

## Backup options

When you tap **Back up to Cloud** or **Save ZIP**, the app asks what to include:

- **Wallpapers on this phone**: in a ZIP, their media, settings and scene. In a cloud backup, the ones that playlists use are uploaded to the drive.
- **Subscribed wallpapers**: links only. They download again from their drive.

Tap **Back up** to start.

## Cloud backup

You need a connected, writable Google Drive. If you have none, tap **Connect**. See [Cloud Storage](cloud-storage.md#connect-google-drive).

### Back up

1. Under **Cloud backup**, select the library under **Back up to**.
2. Tap **Back up to Cloud**, select the options, then tap **Back up**.

::: warning Back up by hand
The **Keep the backup up to date** switch has no effect yet. Tap **Back up to Cloud** again after changes you want to keep.
:::

### Restore

1. Select the library under **Back up to**. The page shows **Backup found** and the date of the last backup.
2. Tap **Restore**, then confirm.

The app restores your playlists, tasks and settings. Subscribed wallpapers come back as subscriptions and download when they are used.

## Offline backup (ZIP)

### Back up

1. Under **ZIP backup**, tap **Save ZIP**.
2. Select the options, then tap **Back up**.
3. Wait until the app shows **Backup completed successfully!**
4. Find the ZIP file in your **Downloads** folder. If Android doesn't allow that, the app saves it in its own folder.
5. Copy the ZIP file to a safe place, for example your computer or cloud storage.

::: tip
The ZIP contains your local wallpaper files, so it can be big. Make sure you have enough free space.
:::

### Restore

There are two ways:

- **In the app**: tap **Restore ZIP**, select the ZIP file, then confirm **Restore from a ZIP backup?**.
- **On a new installation**: in Setup, on the working directory step, tap **Choose a ZIP backup**. See [First Launch Setup](first-launch-setup.md#restore-from-backup-optional). This way does not restore Custom Repositories.

The app unpacks the wallpaper files and restores your playlists, tasks and settings.

## Drives that are not connected

A backup can link to cloud wallpapers from more than one Google Drive. If one of those drives is not connected when you restore, the app warns **Some Cloud libraries aren't connected** and lists them. Their wallpapers, and the playlist entries that use them, are skipped.

- Tap **Cancel**, connect the drives in [Libraries and sources](cloud-storage.md#connect-google-drive), then restore again.
- Or tap **Restore anyway** to restore everything else.

## Move to a new phone

1. On the old phone, make an **offline ZIP backup** and copy the file to the new phone.
2. Install Scrolla Wallpaper on the new phone.
3. In Setup, select the ZIP file on the working directory step.
4. Finish Setup.
5. Set the live wallpaper again. See [Quick Start](quick-start.md#step-4-set-scrolla-wallpaper-as-your-live-wallpaper).

If all your wallpapers are in your Google Drive, you can use a **cloud backup** instead: connect the same Drive on the new phone, then restore. A cloud backup also brings your avatars, sounds, shimeji, cut-ins and theme pictures. Each file is uploaded once, encrypted, and only when the drive does not have it yet.

With [Scrolla Pro](scrolla-pro.md#devices), the new phone takes one of your 5 device spots when you sign in. If you no longer use the old phone, remove it on the **Devices** page.
