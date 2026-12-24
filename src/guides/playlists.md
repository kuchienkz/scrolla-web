---
icon: list
order: 7
date: 2026-12-24
category:
  - Guides
tag:
  - playlists
---

# Playlists

A playlist is a list of wallpapers that play one after another, like songs in a music playlist. The live wallpaper plays wallpapers only from **active** playlists.

There are two kinds of playlist:

- **Playlist**: you select the wallpapers yourself. This page explains it.
- **Dynamic playlist**: the app selects wallpapers for you based on tags. See [Dynamic Playlists](dynamic-playlists.md).

## Create a playlist

1. On the **Home** tab, tap **Playlists**.
2. Tap the **+** button at the top.
3. Tap **Playlist**.
4. Enter a name, for example "Morning Vibes".
5. Tap **Create**.

Each playlist name must be unique. If the name is already in use, the app shows **You already have a playlist with this name.**

## Add wallpapers

1. Tap the playlist to open it.
2. Tap **Add wallpapers**.
3. Tap the wallpapers you want. Wallpapers that are already in the playlist show **Already in playlist**.
4. Tap **Done (... selected)**.

::: details 🖼️ Screenshot placeholder: `playlists/01-select-wallpapers.png`
The wallpaper selection page with several wallpapers selected and the confirm button.
:::

You can also add cloud wallpapers. The app downloads them first (see [Cloud Storage](cloud-storage.md)). On the **Custom** source you can add pictures from a [Custom Repository](custom-repositories.md); the app downloads them into your library.

## Turn a playlist on or off

On the **Playlists** page, use the **switch** on the playlist card.

- A new playlist is **off**.
- An empty playlist has no switch. It shows **Tap to add wallpapers**.
- You can turn on more than one playlist. **Settings** > **Playback** > **Several active playlists** decides how they play together. See [Settings Reference](settings.md#playback).

## Inside a playlist

A playlist has two tabs: **Wallpapers** and **Settings**.

### Wallpapers tab {#wallpapers-tab}

Long-press a wallpaper to open its menu:

| Option | What it does |
|---|---|
| **Select** | Start selecting several wallpapers. |
| **Use as cover** / **Remove as cover** | Use this wallpaper as the picture of the playlist card. |
| **Custom settings** | Change this wallpaper **only in this playlist**. It opens **Custom settings** with two options: **Custom scene** (its own [scene](scenes.md) in this playlist) and **Custom animation settings** (its own [settings](wallpaper-settings.md#where-settings-apply) in this playlist). Tap **Save** when you are done. |
| **Save a copy** | Save a copy of the file to Downloads. |
| **Read picture size** | Read the width and height again. |
| **Remove from playlist** | Remove it from this playlist. The wallpaper stays in your library. |

A wallpaper with its own settings shows **Has custom settings**.

The menu at the top has more options:

- **Shuffle order**: mix the order of the wallpapers once.
- **Rename**
- **Move to folder**
- **Change order**: drag wallpapers into a new order. Tap **Done** when finished.
- **Remove all wallpapers**: remove all wallpapers from the playlist.
- **Delete playlist**: delete the playlist. **Wallpapers are not deleted.**

::: details 🖼️ Screenshot placeholder: `playlists/02-playlist-wallpapers-tab.png`
An open playlist on the Wallpapers tab, with the top menu open.
:::

### Settings tab

- **Folder**: put the playlist in a folder, or in **No folder**.
- **Profile**: which [profile](profiles.md) the playlist belongs to. **All profiles (shared)** shows it in every profile that uses shared resources.
- **Dynamic playlist**: turn this playlist into a [Dynamic Playlist](dynamic-playlists.md).
- **Use own settings**: use custom shuffle and interval settings for this playlist, instead of the default in Settings. See [Playlist settings](#playlist-settings) below.
- **Scene for every wallpaper**: a [scene](scenes.md) that shows on every wallpaper of this playlist, for example a frame or a clock that fits the theme. **Settings** > **Playback** > **Multiple scenes** decides how it mixes with the wallpaper's own scene. See [Multiple scenes](scenes.md#multiple-scenes).
- **Remove all wallpapers** and **Delete playlist**.

## Playlist settings {#playlist-settings}

These settings control **when** the wallpaper changes. Set the default for all playlists in **Settings** > **Playback** > **Default playlist settings**. To use different values for one playlist, turn on **Use own settings** in that playlist's Settings tab.

| Setting | What it does |
|---|---|
| **Switch every** | Change the wallpaper every N seconds. Set it to `0` to turn it off. A duration in a wallpaper's own settings comes first. |
| **Shuffle** | Play wallpapers in random order. |
| **Switch on unlock** | Change the wallpaper when you unlock your phone. |
| **Switch on lock** | Change the wallpaper when the screen turns off. |
| **Wait until it finishes** | For videos and animated wallpapers: wait until the video ends before you change it. |

::: details 🖼️ Screenshot placeholder: `playlists/03-playlist-settings.png`
The Playlist Settings section with all switches visible.
:::

## Organize playlists

### Folders

1. On the **Playlists** page, tap the view button to switch to **Folder view**.
2. To move playlists, long-press a playlist to select it, select more if you want, then tap **More actions** > **Move to folder**.

### Select many playlists

Long-press a playlist to start selecting. Then use **More actions**:

- **Set profile**: assign the selected playlists to a profile, or to **All profiles (shared)**.
- **Move to folder**

Tap the **X** to stop selecting.

## Next steps

- [Wallpaper Settings](wallpaper-settings.md)
- [Animations](animations.md)
- [Dynamic Playlists](dynamic-playlists.md)
