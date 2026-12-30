---
icon: life-ring
order: 20
date: 2026-12-28
category:
  - Guides
tag:
  - troubleshooting
  - faq
---

# Troubleshooting & FAQ

## The wallpaper does not change or does not move

1. Go to **Settings** > **Live wallpaper**. Check that it shows **Running**. If not, tap **Set**.
2. Check that at least one playlist is **on** (switch on the playlist card) and has wallpapers.
3. Check that you are looking at the right [profile](profiles.md). The Playlists page title shows the profile you are editing.
4. Tap **Restart live wallpaper**.
5. Turn on [Developer mode](settings.md#developer-mode), then open **Settings** > **Advanced** > **Live wallpaper log** and look for errors.

## The wallpaper does not switch

- Check that automatic switching is not paused on the [Home Screen Widget](home-screen-widget.md).
- Check the **Switch every** of the playlist. `0` turns it off. See [Playlists](playlists.md#playlist-settings).

## The wallpaper does not scroll

- With **Fit inside** screen fit, the full image is already visible, so there is nothing to scroll. Use **Fill**.
- If the image has the same shape as your screen, there is nothing to scroll. Use a wider or taller image, or use **Zoom** in [Pre-Transform](wallpaper-settings.md#pre-transform).
- Check the Loop animation type. **Static** does not move. Use **Single Axis Scroll**.
- Check the switch timing. With **Number of cycles** or **Fixed duration**, the wallpaper switches after its cycles. See [Animations](animations.md#single-axis-scroll-settings).
- Check that the scroll animation is not paused on the [Home Screen Widget](home-screen-widget.md).

## The scroll is too fast or too slow

Change **Speed (pixels per second)** in the Loop animation. See [Animations](animations.md#single-axis-scroll-settings).

## I can't drag or zoom the wallpaper, or it moves when I don't want it to

- Open **Controls** in the wallpaper's settings and check **Enable controls** and **Pan and zoom**. With **Automatic**, still pictures that scroll can't be dragged: select **On**. See [Controls](wallpaper-settings.md#wallpaper-controls).
- If the wallpaper moves with your phone, turn off **Motion control** and **Roll to scroll** on the same page.
- **Motion control** and **Roll to scroll** need a picture that is larger than the screen.
- One wallpaper can have its own settings. They go before the default ones. See [Where settings apply](wallpaper-settings.md#where-settings-apply).

## My shimeji block a game or an app

Long-press a shimeji and tap **Hold all in place**, or **Hide all**. See [Long-press menu](shimeji.md#long-press-menu).

## The wallpaper is cut off, too big or in the wrong place

Use [Pre-Transform](wallpaper-settings.md#pre-transform) to zoom, move or rotate it. You can set different values for portrait and landscape.

## The wallpaper stops after I restart my phone

Some phones stop live wallpapers after a restart, or stop apps in the background to save battery.

- Set Scrolla again with **Settings** > **Live wallpaper** > **Set**.
- In your phone's settings, turn off battery optimization for Scrolla Wallpaper. The name of this setting is different on each phone brand.

## Tasks do not run, or run late

1. Open **Tasks** > **Task history**. Check if the trigger fired, and which precondition stopped the task.
2. Allow **Alarms and reminders** in **Settings** > **Privacy and permissions** > **Permissions**.
3. Check that the task is **Enabled** and its **Runs (0 = no limit)** is not used up.
4. Turn off battery optimization for Scrolla Wallpaper.
5. If tasks start late while your phone sleeps, set **Settings** > **Playback** > **Scheduled task timing** to **Alarm clock**. See [Scheduled task timing](tasks.md#scheduled-task-timing).

## Wi-Fi tasks do not work

- Allow **Precise location** in **Permissions**.
- Turn on **Location (GPS)** in your Quick Settings. Android needs it to read the Wi-Fi name.
- Check the Wi-Fi name in **Settings** > **Live wallpaper**. Use exactly that name in the task.

## The lock screen shows the same wallpaper as the home screen

- Turn on a Lock Screen profile in **Manage profiles**. See [Profiles](profiles.md#use-a-different-wallpaper-on-the-lock-screen).
- Set the live wallpaper for **Home screen and lock screen**.
- Some phones do not allow live wallpapers on the lock screen.

## The phone gets warm or the battery drains fast

- Lower **Frame rate limit** to **30 FPS · Balanced** or **15 FPS · Battery saver**.
- Turn off **Motion control** in [Controls](wallpaper-settings.md#phone-motion).
- Turn off **Preload videos**.
- Lower **Preload next wallpapers**.
- Use images instead of videos, or use the **Static** loop for very big images.
- Turn off **Show debug info** in **Settings** > **Advanced**, if it is on.

## The audio visualizer does not move

- Open the visualizer's **Audio** panel in the [Scene Editor](scenes.md#audio-visualizer). It shows whether the visualizer can hear your music.
- If it says there is no audio access, tap **Allow**, or allow **Microphone** in **Settings** > **Privacy and permissions** > **Permissions**.
- The bars stay hidden until music plays. Turn on **Test signal** to check the look without music.
- Some phones give no sound levels for some outputs. Set **When audio cannot be read** to **Simulated motion** to show a generic rhythm instead.

## The visualizer is out of sync with the sound

- Bluetooth headphones and speakers delay the sound. [Calibrate audio sync](scenes.md#calibrate-audio-sync) for each output you use.
- After you restore a backup on a new phone, calibrate again. Calibration results are not in backups.

## A video wallpaper has no sound

Video sound is off by default. Turn on **Audio** > **Enabled** in the wallpaper's settings. See [Wallpaper Settings](wallpaper-settings.md#audio).

## Some wallpapers are blurred or hidden

They have the **NSFW** tag. Change **Settings** > **Appearance and content** > **Sensitive content**. See [Content Safety Tag](../legals/content-safety-tag.md).

## Google says "Google hasn't verified this app"

You see this when you connect Google Drive, because Google has not reviewed Scrolla yet. Read [what it means, what you allow, and what you can do instead](cloud-storage.md#unverified-app-warning) before you continue.

## Cloud wallpapers do not download

- Check your network. If **Network for transfers** is **Wi-Fi only**, transfers wait for Wi-Fi.
- Open **Libraries and sources**. If the drive shows **Sign-in needed** or **Sign-in expired**, tap **Sign in again**. If the browser gets stuck, tap **Try another way**.
- Open **Transfer history** > **Log** to see failed transfers.

## An alarm does not ring, or rings late

Alarms need notifications, **Alarms and reminders** and, for the alarm screen, full screen notifications. Open the Alarms page: a card at the top lists what is missing. See [Alarms](alarms.md#troubleshooting).

## Shimeji or cut-ins do not show over my apps

1. Allow Scrolla over other apps when Android asks.
2. Let Scrolla run in the background: tap **Open settings** on the **Keep shimeji running** card.
3. On OPPO, realme, OnePlus, Xiaomi, Redmi, POCO, vivo and iQOO phones, turn on the phone's own floating windows switch. See [Shimeji](shimeji.md#if-shimeji-don-t-show-over-apps).
4. Cut-ins on events play only while Scrolla is your live wallpaper, and only while **Play cut-ins** is on. See [Cut-ins](cut-ins.md#when-cut-ins-play).

## I need more free storage

- Open the **Storage** card on the **Resources** tab to see what takes up space. Tap **Clear** next to **Temporary files**.
- Lower **Cache size limit** in **Settings** > **Cloud and storage**.
- Set **Clean up the cache** to a small number of days, or tap **Clean up now**.
- Use **Clear cache** on wallpapers you do not use often.
- Move wallpapers to the cloud with **Move to Cloud**, then **Remove from device** the ones you do not need offline.

## Report a bug

When you are signed in, send a report in the app:

1. Open your **Account** (tap your picture at the top of **Settings**).
2. Under **Support**, tap **Bug reports**, then **Report a Bug**.
3. Enter a **Title** and a **Description**. Keep **Include app and device details** on.
4. Tap **Send Report**.

**Bug reports** lists your reports with their status: **Open**, **In progress**, **Resolved**, **Won't Fix** or **Withdrawn**. Tap a report to see the developer's reply. You can have one active report at a time. To send a new one before it closes, open it and tap **Withdraw Report**.

Without an account, email the developer with:

1. **Steps to reproduce**: what you did, step by step, before the problem happened. This is the most important part.
2. **Phone model** and **Android version** (required).
3. **App version**: see **App version** at the bottom of the **Settings** page.
4. Your launcher or custom ROM, if you use one.
5. Optional: screenshots, and the file from **Task history** > **Export history**. If the developer asks for the **Live wallpaper log** or **Export database**, turn on [Developer mode](settings.md#developer-mode) first.
