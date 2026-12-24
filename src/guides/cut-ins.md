---
icon: bolt
order: 13.7
date: 2026-12-24
category:
  - Guides
tag:
  - cut-ins
  - companion
  - notifications
---

# Cut-ins

A cut-in is a short burst of art, text and sound that plays when something happens, like a new message, the charger plugged in or an alarm you stop. It plays over your apps, or on your Scrolla wallpaper.

Cut-ins are free. They don't need [Scrolla Pro](scrolla-pro.md).

## Make a cut-in

1. On the **Resources** tab, tap **Cut-ins**.
2. Tap **+** (**New cut-in**).
3. Pick a **Template**, or **Start empty**.

| Template | Looks like |
|---|---|
| **Slash** | A band slashes across the screen and your character slides in. |
| **Banner** | A strip across the middle with your character and the message. |
| **Corner pop** | A small pop in the corner. Good for messages. |
| **Flash** | A bright flash and a big punch-in, for big moments. |

**Start empty** opens the [studio](#cut-in-studio) with no layers.

Tap **Play now** to see a cut-in play on your screen. If it does not play, check that Scrolla is your live wallpaper or may show over other apps.

## Quick edit

A cut-in made from a template opens in quick edit. There you change the parts the template offers:

- **Style**: switch to another template. Your image and text stay.
- **Choose image**: your character or picture. Then **Fit**, **Position in box**, **Flip left to right**, **Flip upside down**, **Turn**, **Opacity** and **Tint**. **Remove a background color** makes one color see-through, like a green screen. For animated images, set the **Animation speed** and **Times to play**.
- Text and colors of the template.
- Sound: **No sound**, or a sound you pick.
- **How long it stays**: how long the cut-in holds before it leaves.
- **Taps while it plays** (see below).
- **Wait before playing again**: a pause, so many messages in a row don't play the cut-in again and again.
- **When to play**: opens the task editor with the cut-in action and a notification trigger. See [When cut-ins play](#when-cut-ins-play).

For more control, tap **Open in Studio**.

### Taps while it plays

| Option | What happens |
|---|---|
| **Close the cut-in** | A tap closes it. |
| **Pass through (see-through)** | Taps reach the app below. Android lets them through only while the cut-in is partly see-through. |
| **Pass around it (solid)** | The cut-in stays solid. Taps outside it reach the app, but taps on it do nothing. A full-screen cut-in blocks every tap while it plays. |

## Cut-in studio

The studio is a timeline editor for every part of a cut-in.

- **Preview**: drag, pinch and twist to move, size and turn the selected layer. Pick a backdrop to test on: **Chat screen**, **Video player**, **Solid color** or **Checkerboard**. Turn on **Show the lock screen frame** to see the lock screen clock.
- **Layers**: tap **Add a layer** to add **Image**, **Text**, **Shape** or **Effect** layers. Effects are **Band**, **Burst**, **Halftone**, **Letterbox**, **Speed lines** and **Vignette**.
- **Timeline**: each layer has rows for the properties you animate, such as **Opacity**, **Zoom**, **Rotation** and **Move across**. Tap **Animate…** to add a property. The **Camera**, **Vibration** and sound rows act on the whole screen.
- **Keyframes**: turn on **Auto-key** to add a keyframe each time you change a layer at the playhead. Tap a keyframe to set its time, its value and the **Curve to the next keyframe**, for example **Ease out**, **Bounce** or **Spring**.
- **Animation presets**: add keyframes from the playhead in one tap, for example **Fade in**, **Slide in from the left**, **Punch zoom** or **Typewriter**.
- **Cut-in settings**: the length, when the entrance ends and the exit starts, and the sound.

On a phone, drag the handle between the preview and the timeline to give one more room. On a wide screen in landscape, such as a tablet, the preview sits on the left.

::: info Flashing light
Cut-ins play at most 3 flashes in a second, to protect people sensitive to flashing light. The timeline warns you when you add more.
:::

### Landscape layout

A cut-in can look different when the phone is sideways. Turn on **Landscape** in the studio to edit the landscape view.

- By default, landscape uses the portrait layout and keyframes.
- When you move a layer or change its keyframes in landscape, the layer gets its own landscape version. Portrait stays as it was.
- In **Layer settings**, the **Own landscape version** switch shows which layers have one. Turn it off to use the portrait layout again.

Changes to the length, the entrance, the exit and the sound apply to both.

## When cut-ins play

On the **Home** tab, tap **Cut-ins** to open **When cut-ins play**. Each event has a row. Pick the cut-in that plays, or **None**.

| Section | Events |
|---|---|
| **Charger and battery** | **Charger plugged in**, **Charger unplugged**, **Low battery** |
| **Wi-Fi** | **Wi-Fi connected**, **Wi-Fi disconnected** |
| **Alarms** | **Alarm stopped**, **Alarm snoozed** |
| **Notifications** | **Notification from any app**, or tap **Add an app** for one app |

Each row is a [task](tasks.md) of the profile you are editing. Tap **Edit task** to add conditions, for example only at night. Cut-ins play on these events only while Scrolla is your live wallpaper.

**Play cut-ins** at the top turns all cut-ins on or off. Off, tasks and events play no cut-ins. **Play now** still works.

### Notification access

Notification events need **Notification access**. Before Android asks, Scrolla explains what this means: any app with this access can read every notification, so only give it to apps you trust. Scrolla uses notifications only to start your tasks and cut-ins, and to show notification details you add to a wallpaper or cut-in. It doesn't save them or send them anywhere.

Without access, the notification rows are grayed out. Tap a row to allow it.

Muted chats and Do Not Disturb stay quiet. In a task, you can also pick apps and set **Only with these words**, so only messages with those words play the cut-in.

## Cut-in settings

On the **Cut-ins** page, tap the settings button to open **Cut-in settings**:

- Show cut-ins on the lock screen and on the home screen wallpaper. On the lock screen you can't touch them.
- **Frame rate limit**: **Screen rate**, 60 or 30 FPS.
- The default for **Taps while it plays**.
- **Quick Settings tile**: tap **Add tile** to turn cut-ins on or off from Quick Settings.

Whether cut-ins play over apps or on the wallpaper follows **Where they show** in [Shimeji settings](shimeji.md#where-they-show). The first time, Android asks you to allow Scrolla over other apps. Until then, cut-ins play on your Scrolla wallpaper.

## Import cut-ins

Tap **Import a zip** on the **Cut-ins** page. A zip can hold cut-ins made in Scrolla, or a pack of alert images: each image becomes a **Corner pop** cut-in, and a sound with the same file name goes into your Sounds library.

## Export a cut-in

Long-press a cut-in on the **Cut-ins** page and tap **Export to Downloads**. Scrolla saves it as a zip file that you can import on another phone.

## Backups

Your cut-ins are in every [backup](backup-restore.md). Their images and sounds are in offline backups and Cloud backups.
