---
icon: bell
order: 13.3
date: 2026-12-02
category:
  - Guides
tag:
  - alarms
  - sounds
---

# Alarms

Scrolla has its own alarm clock. When an alarm rings, the alarm screen shows a wallpaper or a scene of your choice, with your own sound. You stop it with a slide, a math problem, a shake and more.

::: info Before you start
Alarms need **Notifications**. You stop a ringing alarm from its notification, so alarms stay off until notifications are on. The Alarms page shows **Turn on notifications** when they are off.
:::

## Open the Alarms page

On the **Home** tab, tap **Alarms**. The tile shows the next alarm, for example **Next: 07:00**, or **No alarms on**.

The list shows each alarm with its time, its days and when it rings next, for example **Rings in 7 h 30 min**. Use the switch on an alarm to turn it on or off. Long-press alarms to select several, then delete them or set their profile together.

::: tip Your alarms may not ring as set
If the page shows this card, tap **Open settings** and fix what it lists:
- **Alarms and reminders**: so alarms ring on time.
- **Full screen notifications**: so the alarm screen opens by itself, also when the phone is locked.
- **Alarm volume**: if your alarm volume is off.

If alarms ring late, tap **Alarms late? Check your battery settings**.
:::

## Add an alarm

1. Tap **+** (**Add alarm**).
2. Set the time.
3. Under **Repeat**, choose **One time**, **Every day**, **Weekdays**, **Weekends** or your own days.
4. Optional: enter a **Label**, for example "Wake up".
5. Choose the **Background**, the **Sound** and how you stop it (see below).
6. Tap **Save**. A message shows when it rings next, for example **Alarm set. Rings in 7 h 30 min**.

Tap **Preview** to see and hear the alarm screen before you save.

## Profile

**Profile** decides when the alarm can ring. **All profiles** rings always. If you pick a profile, the alarm rings only while that [profile](profiles.md) is active. Until then the alarm shows **Waits for profile ...**.

If you delete a profile, its alarms go with it. The delete dialog tells you how many.

## Background

| Background | What shows |
|---|---|
| **Built-in background** | Scrolla's own alarm background. |
| **Lock screen wallpaper** | The wallpaper Scrolla shows on your lock screen. Without the live wallpaper, the built-in background shows. |
| **A wallpaper** | One wallpaper. Pick it from your phone, your Cloud libraries or a [Custom Repository](custom-repositories.md). A wallpaper that is not on your phone yet is saved to your phone first. |
| **A random wallpaper from a playlist** | A different wallpaper of the playlist each time. |

The alarm screen can't show 3D wallpapers. If the wallpaper or playlist is removed from your phone later, the alarm shows your lock screen wallpaper instead.

### Scene and wake-up motion

Under **Scene**, pick the [scene](scenes.md) of a profile to show on the alarm screen, or **No scene**. If the scene has an [avatar](avatars.md), pick a **Wake-up motion** that the avatar plays when the alarm rings.

## Sound

Tap **Sound** to open **Alarm sound**:

- **Phone sounds**: the alarm sounds, ringtones and notification sounds of your phone, or **Default alarm sound**.
- **My sounds**: audio files you imported. Tap **Import a sound** to add MP3, M4A, OGG, WAV or FLAC files.
- **Silent**: no sound.

Then set:

| Setting | What it does |
|---|---|
| **Volume** | How loud the alarm rings. |
| **Fade in** | The sound starts quietly and gets louder over this time. |
| **Vibrate** | The phone vibrates while the alarm rings. |

Your imported sounds are also in **Resources** > **Sounds**. There you can rename them, put them in folders and delete them. You can't delete a sound while an alarm rings with it: give the alarm another sound first.

## Stop with

Choose how you stop the ringing alarm:

| Method | What you do |
|---|---|
| **Slide** | Slide to stop. |
| **Press and hold** | Press and hold to stop. |
| **Math problem** | Solve a sum. Set the **Difficulty**: **Easy**, **Medium** or **Hard**. |
| **Shake the phone** | Shake the phone to stop. |
| **Type a phrase** | Type the **Phrase** you set, for example "I am awake". |
| **Tap the avatar** | Tap the avatar on the alarm screen. Needs a scene with an avatar. |

After 3 wrong answers or 10 minutes, you can always slide to stop. You are never locked out.

## Snooze and auto stop

| Setting | What it does |
|---|---|
| **Snooze length** | How long a snooze lasts. |
| **Snoozes** | How many times you can snooze, or **No snooze**. |
| **Shorter each time** | Each snooze is shorter than the one before. |
| **Stop ringing after** | The alarm stops by itself after this time. |
| **Notify 2 hours before** | A notification shows 2 hours before the alarm. You can skip that ring from the notification. |

## Looks by rule

A look is a background, a sound and a scene. Under **Looks by rule**, add looks that replace the alarm's own look when their rules hold. For example, a calm look on weekends and a loud one on weekdays.

1. Tap **Add a look**.
2. Give it a **Name**, for example "Weekend".
3. Set its background, sound and scene.
4. Under **Rules**, tap **Add rule**. All rules must hold. A look with no rules always matches.

| Rule | Holds when |
|---|---|
| **Days** | Today is one of the days you chose. |
| **Time of day** | The alarm rings in this time range. |
| **Charger** | The phone is **Charging** or **Not charging**. |
| **Battery** | The battery level is in a range, for example 20% to 100%. |
| **Wi-Fi network** | The phone is on the Wi-Fi with this **Network name**. |

Drag the looks to change their order. **Which look rings** decides between looks that match:

- **First that matches**: the first look in the list.
- **Random**: any matching look.
- **Random, by weight**: a look with a higher **Weight** rings more often.

Turn on **Don't repeat the last look** to get a different look than last time. The line **If it rang now** shows which look would ring at this moment.

## Alarms in tasks

[Tasks](tasks.md) can react to alarms. Add the **Alarm** trigger and choose **Stopped** or **Snoozed**, for **Any alarm** or one alarm. For example, switch to your day playlist when you stop your morning alarm. Alarm triggers run while Scrolla is your live wallpaper. Cut-ins can also play when an alarm stops or snoozes. See [Cut-ins](cut-ins.md#when-cut-ins-play).

## Backups

Alarms and their looks are in every [backup](backup-restore.md). Your imported sounds are in offline backups and Cloud backups. When you restore on another phone, Scrolla finds the alarm's wallpapers, playlists, sounds and profiles there. Anything it can't find becomes the default.

## Troubleshooting

| Problem | Fix |
|---|---|
| The alarm list is gone and shows **Alarms need notifications**. | Tap **Turn on notifications**. |
| The alarm screen does not open by itself. | Allow **Full screen notifications** for Scrolla. Open the card at the top of the Alarms page. |
| The alarm rings late or not at all. | Allow **Alarms and reminders**. Then tap **Alarms late? Check your battery settings** and let Scrolla run in the background. |
| The alarm shows the lock screen wallpaper instead of my wallpaper. | The wallpaper or playlist was removed from your phone. Pick a new background. |
