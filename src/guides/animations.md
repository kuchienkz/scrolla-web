---
icon: film
order: 10
date: 2026-10-23
category:
  - Guides
tag:
  - configuration
  - animation
---

# Animations

Each wallpaper plays in three parts:

1. **Enter**: how the wallpaper appears.
2. **Loop**: what the wallpaper does while it is on screen. The scroll happens here.
3. **Exit**: how the wallpaper leaves when the next one comes.

Open the animation editor from any **Wallpaper settings** section: tap **Animations**. See [Wallpaper Settings](wallpaper-settings.md#where-settings-apply) for where settings apply.

At the top of the editor, select a mode:

- **Manual**: one set of Enter, Loop and Exit animations for every wallpaper.
- **Rules (auto)**: different animations depending on the wallpaper, for example its shape or file type. See [Automatic rules (IFTT)](#automatic-rules-iftt).

Tap **Save** when you are done. Tap **Undo changes** to undo your changes.

::: details 🖼️ Screenshot placeholder: `animations/01-animation-editor-loop.png`
The Animations editor in Manual mode, on the Loop tab.
:::

## Enter

| Setting | What it does |
|---|---|
| **Animation types** | **Fade in**, **Slide in** or **Fall Bounce**. You can select more than one. |
| **Random animation type** | Play a random type from your selection. If it is off, the types play in turn. |
| **Slide in** | For **Slide in**: the direction the wallpaper comes from. Turn on **Random direction** to use a random direction from your selection. |
| **Wait for Exit Animation** | Wait until the previous wallpaper has finished its exit before this one enters. |
| **Duration (seconds)** | How long the enter animation takes. |
| **Easing Mode** | The speed curve: **Linear**, **Ease in**, **Ease out** or **Ease In Out**. |

## Loop

### Loop types

| Type | What it does |
|---|---|
| **Single Axis Scroll** | Moves the wallpaper from a start position to a finish position. This is the classic Scrolla scroll. |
| **Static** | The wallpaper does not move. |
| **Panorama360** | Shows a 3D panorama. Use it for wallpapers with **3D picture** turned on. |

### Single Axis Scroll settings

**Timing**: select one:

- **Speed (pixels per second)**: the scroll moves at a constant speed. Big images take longer. Then select when the wallpaper switches:
  - **Until the playlist switches**: keep scrolling until the playlist's [switch interval](playlists.md#playlist-settings).
  - **Number of cycles**: switch to the next wallpaper after this many **Cycles**.
- **Fixed duration**: one cycle always takes the same number of seconds (**Duration (seconds)**), then the wallpaper switches.

One cycle is one scroll from start to finish, or there and back with **Go back and forth**.

**Start position** and **End position**: where the scroll starts and ends.

- **Relative Position**: a point such as **Top left**, **Center** or **Bottom right**.
- **Offset X (Pixels)** and **Offset Y (Pixels)**: move that point by a number of pixels.

The default scroll goes from **Top left** to **Bottom right**. With **Fill** screen fit, the picture only extends past the screen in one direction, so it scrolls along that direction.

**Each cycle**:

- **Go back and forth**: when the scroll reaches the end, it goes back to the start. If this is off, it jumps back to the start.

**Pan and zoom**:

- **Allow pan and zoom**: lets you drag and pinch the wallpaper on your home screen while it scrolls. It is on by default for GIFs, animated WebP and videos. The wallpaper follows your fingers smoothly.
- **Move back after (seconds)** and **Move back over (seconds)**: after you stop touching it, the wallpaper waits, then moves back smoothly.

::: tip Make the scroll slower or faster
Change **Speed (pixels per second)**. A lower number is slower. Try values between 20 and 100.
:::

### Static settings

**Timing**:

- **Same as the playlist**: use the normal timing.
- **No limit**: the wallpaper does not end on its own.
- **Custom duration**: the wallpaper ends after **Max duration (seconds)**.

**Pan and zoom**:

- **Allow pan and zoom**: drag and pinch the wallpaper on your home screen.
- **Move back on its own**: after you stop touching it, the wallpaper moves back to its starting position.

## Exit

| Setting | What it does |
|---|---|
| **Animation types** | **Fade out**, **Slide out**, **Bounce Fly** or **Reverse**. If you select nothing, there is no exit animation. |
| **Random animation type** | Play a random type from your selection. |
| **Slide-out Properties** | For **Slide out**: the direction the wallpaper leaves to. |
| **Duration (seconds)** | How long the exit animation takes. |
| **Easing Mode** | The speed curve. |

## Automatic rules (IFTT) {#automatic-rules-iftt}

IFTT means "If This, Then That". You make rules such as: **if** the wallpaper is very wide, **then** use a panorama scroll.

The app checks the rules **from top to bottom**. It uses the **first rule that matches**. If no rule matches, it uses **Otherwise**.

### Create a rule

1. Select **Rules (auto)** at the top of the Animations editor.
2. Tap **Add rule**. The **Edit rule** page opens.
3. Under **if**, add a condition:
   1. Select a variable, for example **Aspect ratio**.
   2. Select an operator, for example "greater than".
   3. Enter a value, for example `2.0`.
4. Under **then**, tap **Animations** and set the animations for this rule.
5. Save the rule.
6. Tap **Otherwise** to set the animations for all other wallpapers.
7. Tap **Save**.

::: details 🖼️ Screenshot placeholder: `animations/02-iftt-rule-editor.png`
The Edit IFTT Rule page with one condition and the THEN section.
:::

### Variables you can use

| Variable | Meaning |
|---|---|
| **Width** / **Height** | The size of the wallpaper in pixels. |
| **Width ratio** / **Height ratio** | The wallpaper size compared to your screen size. A Width Ratio of `2` means the wallpaper is twice as wide as the screen. |
| **Aspect ratio** | Width divided by height. More than `1` is wide. Less than `1` is tall. |
| **File size** | In KB or MB. |
| **File type** | The file type, for example `mp4` or `png`. |

### AND and OR

- Conditions in the **same group** must **all** be true (AND).
- Use **Add group** for another group. The rule matches if **any** group is true (OR).

### Example rules

| Rule | Condition | Then |
|---|---|---|
| 1 | **File type** equals `mp4` | Loop: **Static** (let the video play) |
| 2 | **Aspect ratio** greater than `2.0` | Loop: **Single Axis Scroll**, slow speed |
| ELSE | (no condition) | Your normal animations |
