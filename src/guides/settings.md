---
icon: gear
order: 19
date: 2026-12-28
category:
  - Guides
tag:
  - settings
  - reference
---

# Settings Reference

Tap **Settings** in the bottom bar to open **Settings**. **Live wallpaper** is at the top. Below it, the settings are grouped into pages. This page explains each one.

To find a setting by name, tap the search button at the top (**Search settings**).

::: details 🖼️ Screenshot placeholder: `settings/01-preferences.png`
The Settings page with the Live wallpaper section and the list of settings pages.
:::

## Live wallpaper

The status of the live wallpaper.

| Item | What it does |
|---|---|
| **Running** / **Not running** | Shows whether Scrolla is your live wallpaper now. When it runs, it also shows the active playlist, the current wallpaper and the network state. |
| **Set** | Opens the Android live wallpaper preview, so you can set Scrolla as your wallpaper. |
| **Stop** | Stops the wallpaper service. Your phone goes back to the system default wallpaper. |
| **Restart live wallpaper** | Restarts the wallpaper engine. Try this first when the wallpaper looks wrong or does not move. |
| **Refresh status** | Reads the current network and playback state again. |

::: info Wi-Fi name not shown?
On Android 10 and newer, the app can only read the Wi-Fi name when **Location (GPS)** is on in Quick Settings and the app has **Precise** location permission.
:::

## Playback {#playback}

### Playlists

**Several active playlists**: what happens when more than one playlist is active.

| Option | Result |
|---|---|
| **Mix all** | All wallpapers from the active playlists play as one big playlist. The settings of each playlist are not used. |
| **Take turns** | One wallpaper from each active playlist, in turn. |
| **One after another** | All wallpapers of one playlist, then all wallpapers of the next playlist. |

**Default playlist settings**: switch interval, shuffle, and switch on lock or unlock, for all playlists. See [Playlists](playlists.md#playlist-settings).

### Wallpapers

- **Default wallpaper settings**: Screen Fit, Base Color, Pre-Transform, Animations, [Controls](wallpaper-settings.md#wallpaper-controls), Audio and 3D settings for all wallpapers. See [Wallpaper Settings](wallpaper-settings.md).
- **Scene**: layers, clock, audio visualizer and shapes around your wallpapers, for the profile you are editing. See [Scenes](scenes.md).
- **Multiple scenes**: what shows when a wallpaper has its own scene, a playlist scene and a custom scene in the playlist. **Override** shows one of them. **Stack** shows all of them, one on top of the other. See [Multiple scenes](scenes.md#multiple-scenes).
- **Loading wallpaper** and **Fallback wallpaper**: what shows while wallpapers are being prepared, and when no wallpaper is available. See [Wallpaper Settings](wallpaper-settings.md#loading-and-fallback-wallpapers).

### Tasks

**Scheduled task timing**: **Normal**, or **Alarm clock** for tasks that must start on time while your phone sleeps. See [Scheduled task timing](tasks.md#scheduled-task-timing).

### Audio Visualizer

- **Best sampling rate**: each reading is a short slice of the sound, about 21 ms. On: the readings follow each other without gaps, about 47 per second, so every part of the music is read and short beats are not missed. Off: 20 readings per second. They cover less than half of the sound, so short drum hits can be missed. Off uses slightly less battery. This setting applies only with [microphone access](scenes.md#audio-visualizer). The sound of video wallpapers is always read in full.
- **Calibrate audio sync**: lines the bars up with the sound of the current output. It shows the output and its saved delay. See [Calibrate audio sync](scenes.md#calibrate-audio-sync).

### Rendering

**Frame rate limit**: a lower frame rate uses less battery and makes the phone less warm.

- **15 FPS · Battery saver**
- **30 FPS · Balanced**
- **60 FPS · Standard**
- **Custom** (10 to 120)

### Preloading

- **Preload next wallpapers**: prepare the next 0 to 3 wallpapers in advance, so switches are smoother. More uses more memory.
- **Preload videos**: also prepare videos in advance. This can cause stutter or battery drain on slower phones. The app limits it to 1 video.

## Cloud & Storage {#cloud-storage}

### Cloud

| Item | What it does |
|---|---|
| **Libraries and sources** | Connect and manage Google Drive and [Custom Repositories](custom-repositories.md). See [Cloud Storage](cloud-storage.md). |
| **Backup and restore** | Cloud and ZIP backups. See [Backup & Restore](backup-restore.md). |

### Transfers

| Item | What it does |
|---|---|
| **Uploads and downloads at once** | How many cloud uploads or downloads run at the same time. |
| **Network for transfers** | **Any network** (Wi-Fi or mobile data) or **Wi-Fi only**. |
| **When Wi-Fi drops** | Only with **Wi-Fi only**. **Pause** stops running downloads and resumes them later. **Continue** lets them finish. |
| **Unrestrict network for Dynamic Playlist Batches** | Only with **Wi-Fi Only**. [Dynamic Playlist](dynamic-playlists.md) batches download on any connection, including mobile data. |

### Cache

- **Cache size limit**: the maximum space for cloud thumbnails and downloads (100 MB to 10 GB).
- **Clean up the cache**: deletes old cached cloud wallpapers every N days (0 to 30). Set it to **Never** to keep them. Wallpapers that playlists or tasks use are never deleted.
- **Clean up now**: runs the cleanup at once and shows how much space it freed.

### Misc

Only for signed-in users. **Maximum compatibility (experimental)** changes how [Custom Repositories](custom-repositories.md) work. Use it at your own risk.

## Performance {#performance}

### Thumbnails

- **Thumbnail size**: **One size for all (less storage)** uses less space. **One per frame size (faster)** loads faster. Changing it clears the thumbnail caches.
- **Animated thumbnails**: show moving thumbnails for animated wallpapers. To apply a change to existing thumbnails, tap **Clear thumbnail cache**.
- **Clear thumbnail cache**: deletes all thumbnails. The app makes them again when needed.

### Processing

**Thumbnails made at once**: how many thumbnails the app makes at the same time in the background. Lower it if the app is slow while you scroll through a big library.

## Appearance & Content {#appearance-content}

### Appearance

- **Theme**: the colors of the app, per profile, and the style of its navigation bar and icons. See [App Themes](themes.md).
- **Home screen widget**: colors, opacity and wallpaper tags of the widget. See [Home Screen Widget](home-screen-widget.md).

### Content

- **Sensitive content**: how wallpapers with the **NSFW** tag show in the app: **Hidden**, **Blur** or **Show**. See [Content Safety Tag](../legals/content-safety-tag.md).
- **AI-generated tags**: the tags that mark a picture as AI-generated. A tag also matches longer tags with the same words: `ai_generated` matches `ai_generated_art`. Upper and lower case, `_` and `-` do not matter. Add tags (your tags are suggested), remove them, or tap **Reset to default**. The viewer's **AI** label and **Hide AI-generated content** of [Custom Repositories](custom-repositories.md) use them.

## Privacy & Permissions {#privacy-permissions}

| Item | What it does |
|---|---|
| **Ad privacy choices** | Change your ad consent choices. Shown only where the law asks for it. |
| **Non-personalized ads** | Ads are not based on your interests. Ads still show. Always on, and locked, while **Telemetry** is **Off**. |
| **Telemetry** | What the app sends to the developer when something goes wrong: **Default**, **Minimal** or **Off**. See [Telemetry levels](#telemetry). |
| **Permissions** | Allow or check **Alarms and reminders**, **Precise location** and **Microphone**. See [First Launch Setup](first-launch-setup.md#permissions). |

### Telemetry levels {#telemetry}

Telemetry means crash and error reports. They help the developer find and fix bugs. **Default** is on until you change it.

| | Default | Minimal | Off |
|---|---|---|---|
| Crashes and errors, with the place in the code | ✓ | ✓ | – |
| Device model, Android version, app version | ✓ | ✓ | – |
| Recent app events before an error (screen changes, wallpaper engine log lines) | ✓ | ✓ | – |
| Taps before an error | ✓ | – | – |
| Screenshot and screen layout at the error | ✓ | – | – |
| Screen replay (some sessions, and sessions with an error) | ✓ | – | – |
| Performance data, app logs, session counts | ✓ | – | – |
| Non-personalized Ads | Your choice | Your choice | Always on |

Your wallpapers, playlists, tags and settings are never sent.

- A **lower** level applies at once.
- A **higher** level applies after you restart the app. The app tells you so.

## Advanced

**Reset all settings** resets all settings to their defaults. Your wallpapers, playlists and tasks are not deleted.

### Developer mode {#developer-mode}

Tools for finding bugs are hidden until you need them. To show them, tap **App version** at the bottom of the Settings page seven times. **Advanced** then has a **Developer** section:

| Item | What it does |
|---|---|
| **Developer mode** | Turn it off to hide these tools again. |
| **Live wallpaper log** | Shows service events, wallpaper switches and errors. Logs are deleted after 3 days. |
| **Show debug info** | Shows technical information on the wallpaper. It can slow down the wallpaper. |
| **Debug info look** | The size and style of the debug info. |
| **Export database** | Opens the share menu with a copy of the app database. It contains your account email and logs, so send it only to the developer, when asked. |

Developer mode also adds technical details to error messages, task history and transfers.

## Guides, Tutorials and Licenses

| Item | What it does |
|---|---|
| **Guides** | Opens these guides in your browser. |
| **Tutorials** | Shows the **Quick start** card again, or one tour: Home, Resources, **Playlist page** or **Task editor**. **Hide all tutorials** marks every tour and the quick start as done. |
| **Licenses** | The open-source licenses of the libraries and fonts in the app. |

The **App version** is at the bottom of the Settings page. Include it when you report a bug.

## Account

To sign in, tap **Sign in with Google** at the top of the Settings page. When you are signed in, tap your picture to open your **Account**, with **Purchase history**, **Devices** (the devices that use your [Scrolla Pro](scrolla-pro.md#devices)), **Bug reports**, **Sign out** and **Delete account**. See [Delete Your Account and Data](../legals/delete-account.md).
