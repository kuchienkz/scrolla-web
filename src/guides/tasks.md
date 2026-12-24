---
icon: clock
order: 13
date: 2026-12-24
category:
  - Guides
tag:
  - tasks
  - automation
---

# Tasks

A task changes your wallpaper setup automatically. Each task has three parts:

1. **Triggers**: **when** the task runs. For example, every day at 07:00, when you connect to your home Wi-Fi, or when you plug in the charger.
2. **Conditions**: extra checks. The task runs only if they are all true. For example, only if the phone is charging.
3. **Actions**: **what** the task does. For example, turn on the "Night" playlist.

::: tip Example
"Every weekday at 22:00, if the phone is charging, switch to my Night playlist."
:::

::: warning Permissions
For exact times, allow **Alarms and reminders**. The Tasks page shows **Scheduled tasks may run late** while it is off. For Wi-Fi names, allow **Precise location** and turn on Location (GPS). For notification triggers, allow notification access. See **Settings** > **Privacy and permissions** > **Permissions**.
:::

## Create a task

1. On the **Home** tab, tap **Tasks**.
2. Tap **New task**.
3. Fill in **Basics** (see below).
4. Tap **Add trigger** and set at least one trigger.
5. Optional: tap **Add condition** to add checks.
6. Tap **Add action** and set at least one action.
7. Tap **Save**.

The app checks the task before it saves. For example, it shows **No actions** if you forgot the action, or asks you to choose a playlist if an action has none.

::: details 🖼️ Screenshot placeholder: `tasks/01-create-task.png`
The New task page with the Basics, Triggers, Conditions and Actions sections.
:::

## Basics

| Setting | What it does |
|---|---|
| **Name** | A name with at least 2 characters. Each name must be unique. |
| **Folder** | Put the task in a folder, or in **No folder**. |
| **Profile** | The [profile](profiles.md) the task belongs to, or **All profiles**. |
| **Enabled** | Turn the task on or off. |
| **Repeats** | The task runs again each time it triggers. |
| **Runs (0 = no limit)** | Run the task only this many times. `0` means no limit. |

## Triggers

| Trigger | Runs the task |
|---|---|
| **Schedule** | At set times. |
| **Network** | When your network changes. |
| **Low battery** | When the battery drops to a level. |
| **Charger** | When you plug in or unplug the charger. |
| **Alarm** | When an [alarm](alarms.md) stops or snoozes. |
| **Notification** | When an app posts a notification. |

### Schedule

Runs the task at set times. Use the helper tabs:

- **Weekly**: choose **Every day** or **Choose days**, then set the **Time**.
- **Monthly**: choose the **Days of the month**, then set the time.
- **Manual**: write a cron expression yourself.

In **Manual** mode, the format is:

```
second  minute  hour  day-of-month  month  day-of-week  year
```

Tap **Check and apply** to check the expression. If you are not sure, use the **Weekly** or **Monthly** helper and look at the expression it makes.

::: details Advanced cron forms
These forms work in **Manual** mode. Each one must fill the whole field.

| Field | Form | Means |
|---|---|---|
| Day of week | `1#1` | The first Monday of the month (`n#k`: weekday `n`, `k`-th time, 1 to 5). |
| Day of week | `5L` | The last Friday of the month. |
| Day of month | `L` | The last day of the month. |
| Day of month | `L-2` | Two days before the last day of the month. |

Day-of-week numbers count Monday as 1 and Sunday as 7. If the task card shows **No next run**, the expression has a form that Scrolla can't run.
:::

::: details 🖼️ Screenshot placeholder: `tasks/02-cron-weekly.png`
The schedule editor on the Weekly tab with some days and a time selected.
:::

#### Scheduled task timing {#scheduled-task-timing}

Some phones hold tasks back while they sleep, so a task set for 04:00 can start hours late. To change this, go to **Settings** > **Playback** > **Tasks** > **Scheduled task timing**:

| Option | Plus | Minus |
|---|---|---|
| **Normal** (default) | No alarm icon. Your clock and lock screen show only your real alarms. | While your phone sleeps, it may hold a task back, so the task can start late. |
| **Alarm clock** | Tasks start on time, even while your phone sleeps. | An alarm icon shows in the status bar, and your next task shows as your next alarm. Uses a little more battery. |

**Alarm clock** needs **Alarms and reminders**. Until you allow it, tasks use **Normal**. The setting applies to every scheduled task.

### Network

Runs the task when your network changes.

| Setting | Options |
|---|---|
| **Network type** | **Any**, **Wi-Fi** or **Mobile data**. |
| **Wi-Fi name (SSID)** | Leave it empty for any Wi-Fi. Enter a name to match only that network. |
| **Airplane mode** | **Doesn't matter**, **Airplane mode on** or **Airplane mode off**. |
| Runs | **When it matches**: when the condition becomes true (for example, you connect). **When it stops matching**: when it becomes false (for example, you disconnect). |

::: tip
To do something when you **arrive** home, use **When it matches** with your home Wi-Fi name. To do something when you **leave**, make a second task with **When it stops matching**.
:::

### Low battery

Runs once when the battery drops to the level you set (5% to 50%, default 15%) or below, while the phone is not charging.

### Charger

Runs when you plug in the charger (**Plugged in**) or unplug it (**Unplugged**).

### Alarm

Runs when an alarm is **Stopped** or **Snoozed**. Choose **Any alarm** or one alarm. Runs while Scrolla is your live wallpaper.

### Notification

Runs when an app posts a notification.

- **Any app**, or **Choose apps**.
- **Only with these words**: separate words with commas. Leave it empty to react to every message.

Runs while Scrolla is your live wallpaper. Muted chats and Do Not Disturb stay quiet. This trigger needs notification access. Scrolla reads new notifications to know when to run the task. It doesn't save them or send them anywhere.

## Conditions

Conditions are checked when a trigger fires. If one is false, the actions do not run.

| Condition | Checks |
|---|---|
| **Network or Wi-Fi name** | Network type, Wi-Fi name (**Is**, **Is not** or **Contains**) and airplane mode. |
| **Screen locked or unlocked** | **Phone is locked**, **Phone is unlocked**, **Screen is off** or **Screen is on**. |
| **Battery and charging** | A minimum battery level and the charging state: **Any**, **Must be charging** or **Must not be charging**. |
| **Active playlist** | A playlist **Must be active** or **Must not be active**. |
| **Time and days** | A time range and the days of the week. Tap the day buttons to turn them on or off. |
| **Active profile** | A profile **Must be active** or **Must not be active**. |

## Actions

| Action | What it does |
|---|---|
| **Activate playlist** | Changes which playlists are active. **Mode**: **Switch to playlist** (turn on only these playlists), **Turn on playlist** (turn these on too) or **Turn off playlist**. Tap **Choose playlists…** to choose them. |
| **Activate lock screen playlist** | The same, for the lock screen [profile](profiles.md). |
| **Next wallpaper** | Switches to the next wallpaper in the active playlist. |
| **Activate task** | Controls another task: **Run task**, **Turn on task** or **Turn off task**. |
| **Set image wallpaper** | Sets a normal (not live) image wallpaper from a file path. |
| **Play avatar motion** | Every [avatar](avatars.md) on the screen plays the motion you choose, once. |
| **Play a cut-in** | Plays a [cut-in](cut-ins.md). |
| **Summon or unsummon a shimeji** | Brings a [shimeji](shimeji.md) out, or puts it away. |
| **Show shimeji** / **Hide shimeji** | Shows or hides every shimeji, over apps and on the wallpaper. |

You can add more than one action. They run in order.

::: tip Shortcuts for shimeji and cut-ins
The **Shimeji** and **Cut-ins** tiles on the Home tab make these tasks for you. See [When shimeji show](shimeji.md#when-shimeji-show) and [When cut-ins play](cut-ins.md#when-cut-ins-play).
:::

## The task list

- Each task card shows when it runs next, for example **Next: ...**, or **No next run**.
- Tap the card menu to **Edit**, **Duplicate** or **Delete** a task.
- Long-press tasks to select several. Then **Set profile** or **Move to folder**.
- Tap **Check tasks** to check all tasks for problems.

::: details 🖼️ Screenshot placeholder: `tasks/03-task-list.png`
The Tasks page with some task cards and their next run time.
:::

## Task history

To see what your tasks did, tap **Task history** on the Tasks page.

- Each entry shows the task, the time and the result.
- Filter by date, by status, by type (**Action**, **Trigger**, **Condition**, **Status change**, **Schedule** or **Reschedule**), or by one task. **Reset** clears the filters.
- **Schedule** and **Reschedule** entries show when your scheduled tasks run next, and why that changed.
- Tap **Export history** to save the entries that match your filters as a file in Downloads.
- Tap an entry to see details: **Message**, **Trigger**, **Condition** and **Error and cause**.
- Tap **Clear history** to delete all entries.

The app keeps entries for 7 days.

::: tip Task did not run?
Open **Task history** first. It shows whether the trigger fired and which condition stopped the task.
:::

## Example recipes

### Night wallpapers at 22:00, day wallpapers at 07:00

1. Create a playlist "Night" and a playlist "Day".
2. Task 1: **Schedule**, Weekly, Every day, 22:00. Action: **Activate playlist**, **Switch to playlist**, "Night".
3. Task 2: **Schedule**, Weekly, Every day, 07:00. Action: **Activate playlist**, **Switch to playlist**, "Day".

### New wallpaper at 23:00, only while charging

1. Trigger: **Schedule**, Weekly, Every day, 23:00.
2. Condition: **Battery and charging**, **Must be charging**.
3. Action: **Next wallpaper**.

::: info
To change the wallpaper at a fixed interval, **Switch every** in [playlist settings](playlists.md#playlist-settings) is simpler than a task.
:::

### Work wallpapers on office Wi-Fi

1. Trigger: **Network**, Wi-Fi, SSID "Office-WiFi", **When it matches**.
2. Action: **Activate playlist**, **Switch to playlist**, "Work".
3. Make a second task with **When it stops matching** that switches back to your normal playlist.

### Charging wallpapers

1. Trigger: **Charger**, **Plugged in**. Action: **Activate playlist**, **Turn on playlist**, "Charging".
2. Second task: **Charger**, **Unplugged**. Action: **Activate playlist**, **Turn off playlist**, "Charging".
