---
icon: images
order: 5
date: 2026-12-28
category:
  - Guides
tag:
  - wallpapers
  - library
---

# Managing Your Wallpaper Library

Open your library from **Resources** > **Wallpapers**.

::: details 🖼️ Screenshot placeholder: `library/01-wallpaper-library.png`
The Wallpapers page with the search bar, filters and a grid of wallpapers.
:::

## Local, cloud and custom wallpapers

The library has three sources. Use the selector at the top to switch:

- **This device**: wallpapers on your device.
- **Cloud**: wallpapers in your connected Google Drive libraries. See [Cloud Storage](cloud-storage.md).
- **Custom**: search a public wallpaper API and download from it. See [Custom Repositories](custom-repositories.md).

Each wallpaper can show a badge:

| Badge | Meaning |
|---|---|
| **On this device** | A normal wallpaper stored on your device. |
| **Subscribed** | A cloud wallpaper that is downloaded and kept on your device. |
| **Previewed** / **Preview cached** | A cloud wallpaper that is temporarily stored on your device. |
| **Temporary (dynamic playlist)** | A temporary cloud wallpaper that a [Dynamic Playlist](dynamic-playlists.md) downloaded. The app manages it for you. |
| **Animated or video** | A video or animated wallpaper. |

## View a wallpaper

- **Tap** a wallpaper to see it full screen, with its details and tags. Tap **Copy tags** to copy its tags, then paste them into another wallpaper with **Copy from…** > **Clipboard** in the [wallpaper editor](importing-wallpapers.md#the-wallpaper-editor).
- **Long-press** a wallpaper to see its details and the actions you can do with it.

In the full-screen viewer:

- **Swipe**, or tap the arrows, to go to the next or previous wallpaper. When you close the viewer, the list shows the last wallpaper you looked at in its top row.
- **Double tap** to zoom in where you tapped. Double tap again to zoom out. Tap once to show or hide the buttons.
- **Videos** and **animated GIF or WebP** wallpapers have a play button and a slider to move through them. Previews start without sound. When you turn the sound on, it stays on for other videos until you close the app.
- Labels at the top right: **GIF**, **WebP** or **Video**, and **AI** when a tag says the wallpaper is AI-generated (see **AI-generated tags** in the [Settings Reference](settings.md#appearance-content)). Tap a label to see the tags it comes from.

## Search and filter

- **Search**: type a tag or a file name. To find one wallpaper by its number, type `#id:` and the number, for example `#id:123`.
- **Add tag filter**: add tags to show only wallpapers that have them. You can also exclude a tag.
- **Size**: show only wallpapers smaller than 2, 10, 20 or 50 MB, or tap **Custom…** to set a minimum and maximum size.
- **Filter** (This device): show **Subscribed**, **On this device** or **Temporary** wallpapers. Temporary wallpapers are hidden until you turn them on here.
- **Filter** (Cloud): show **Subscribed**, **Previewed** or **Not subscribed** wallpapers.

To clear a filter, tap **Clear**.

## Folders

You can sort the wallpapers on your phone into folders, the same as playlists and tasks. Folders are shared by all profiles.

1. On the **This device** tab, tap the view button to switch to **Folder view**.
2. The folder bar above the grid shows where you are. Tap a folder to open it, or tap a name in the path to go back up.
3. Use the folder bar to make a new folder, rename it or delete it.

To move wallpapers, select them, then tap **Move to folder**. Deleting a folder also deletes its subfolders. Everything inside moves to the top level and stays in your library.

To give a wallpaper a name of its own, use **Rename wallpaper**. Leave it empty to show the file name.

Avatars, sounds, shimeji and cut-ins have folders too. Their actions include **Export to Downloads**.

## Select many wallpapers

1. Long-press a wallpaper and tap **Select**.
2. Tap more wallpapers to add them to the selection.
3. To select more at once, open the select options:
   - **Select all**: selects the wallpapers that are loaded on screen.
   - **Select all in library**: selects every wallpaper in your library that matches the current search and filters.
4. Open **Wallpaper actions** to act on all selected wallpapers.
5. Tap **Cancel selection** to stop selecting.

## Wallpaper actions

Some actions are available only for some wallpapers. If an action is not available, the app shows the reason.

| Action | What it does |
|---|---|
| **Edit settings** | Edit tags and settings of a local wallpaper. |
| **Edit settings (override)** | Change the settings of a subscribed or temporary cloud wallpaper without changing the original on the cloud. |
| **Go to source** | Show the wallpaper that a temporary wallpaper came from, in your library or in the cloud. One wallpaper at a time. To see all wallpapers again, remove the **Source** filter above the grid. |
| **Open with…** | Open the image or video in another app on your phone. One wallpaper on this device at a time. |
| **Save a copy** | Save a copy of the wallpaper file to your Downloads folder. |
| **Compute fingerprints** | Compute a picture "fingerprint". The app uses it to find duplicates. |
| **Read picture size** | Read the width and height of the wallpaper again. |
| **Clear cache** | Delete thumbnails and temporary files for the wallpaper. They are created again when needed. |
| **Delete** | Remove the wallpaper from Scrolla. |
| **Move to Cloud** | Upload a local wallpaper to your Google Drive. See [Cloud Storage](cloud-storage.md#move-local-wallpapers-to-the-cloud). |
| **Save to device** / **Remove from device** | Keep, or stop keeping, a cloud wallpaper on your device. |
| **Refresh from Cloud** | Download the latest tags and settings of a subscribed wallpaper. Tags you changed on this device stay as you set them. |
| **Move to device** | Download a cloud wallpaper and turn it into a normal local wallpaper. |

::: warning
**Delete** and **Delete permanently** cannot be undone. A deleted wallpaper no longer plays in any playlist. If Google Drive can't delete a cloud wallpaper, the app tells you and keeps it in your library, so you can try again.
:::

::: details 🖼️ Screenshot placeholder: `library/02-wallpaper-actions.png`
The Wallpaper Actions list for a selection of wallpapers.
:::

## Export a wallpaper

1. Long-press the wallpaper, or select several.
2. Tap **Save a copy**.

The app saves the files to your **Downloads** folder. On some Android versions, direct writes to Downloads are not allowed. Then the app saves to its own external files folder and shows you the path.

## Next steps

- [Tags & Datasets](tags-and-datasets.md)
- [Playlists](playlists.md)
