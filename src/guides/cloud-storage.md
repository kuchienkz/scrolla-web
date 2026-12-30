---
icon: cloud
order: 16
date: 2026-12-28
category:
  - Guides
tag:
  - cloud
  - google-drive
---

# Cloud Storage (Google Drive)

Connect your Google Drive to:

- keep big wallpaper collections on the cloud instead of on your phone,
- use the same wallpapers on more than one device,
- back up your playlists, tasks and settings (see [Backup & Restore](backup-restore.md)).

## Words used on this page

| Word | Meaning |
|---|---|
| **Cloud repository** | A folder in your Google Drive that Scrolla uses, for example `scrolla-wp`. |
| **Move to Cloud** | Upload a local wallpaper to the cloud repository. |
| **Subscribe** | Download a cloud wallpaper and **keep** it on your device, so it works offline. |
| **Cached** | A cloud wallpaper or thumbnail that is stored on your device **temporarily**. The app can delete it to free space. |
| **Temporary** | A temporary cloud wallpaper that a [Dynamic Playlist](dynamic-playlists.md) downloaded. |
| **Device override** | Your own settings or scene for a cloud wallpaper. It stays on this device until you upload it. |

## Connect Google Drive

1. Go to **Settings** > **Cloud and storage** > **Libraries and sources**.
2. Tap **Add** (the **+** button), then tap **Google Drive library**.
3. Tap **Sign in with Google** and sign in. Google warns that it [hasn't verified this app](#unverified-app-warning): read what that means, then decide. To continue, allow access to Google Drive.
4. When you see **Signed in**, tap **Next**. If the browser gets stuck, go back to Scrolla and tap **Try another way**.
5. Enter the **Folder** in your Drive, for example `scrolla-wp`. If the folder does not exist, the app creates it.
6. Check the summary and tap **Save**.

::: details 🖼️ Screenshot placeholder: `cloud/01-connect-wizard.png`
The Connect Cloud Drive wizard on the "Select Cloud Sync Path" step.
:::

## Unverified app warning

When you connect Google Drive, Google shows a warning: **Google hasn't verified this app**. This is expected at the moment. It is still right to stop and check before you continue.

### Why you see it

Scrolla asks for access to your Google Drive. Google reviews apps that ask for this kind of access, and Scrolla **has not been reviewed yet**. The developer is preparing the app for that review. Until it passes, Google shows this warning. The warning means Google has not checked the app. It does not mean Google found a problem.

Signing in to your Scrolla account is separate and does not ask for access to your Drive.

### What you allow

Google's permission is broad: it lets the app **see, edit, create and delete all of your Google Drive files**. Scrolla needs much less than that:

- It looks for the folder you choose, for example `scrolla-wp`, or creates it. It works with your wallpapers and backups in that folder.
- It deletes cloud files only for things you do in the app, for example when you delete a cloud wallpaper.
- Files go directly between your device and your Drive. The developer does not receive them.
- You enter your password on Google's page, in your browser. Scrolla never sees it. The sign-in key that Google gives the app is stored encrypted on your device.

Google does not enforce the folder limit. It is how the app works, so you have to trust the app on this. See also the [Privacy Policy](../legals/privacy_policy.md).

### If you want to continue

Continue only if you installed Scrolla from Google Play and you just tapped **Sign in with Google** in the app yourself. If the warning appears at any other time, close the page.

1. On the warning, tap **Advanced**.
2. Tap **Go to** followed by the app's name and **(unsafe)**. Google uses this word for every app it has not verified.
3. Read the permissions, then allow access.

### If you are not comfortable

You do not need Google Drive to use Scrolla. You can:

- **Skip it.** Keep your wallpapers on your device, and use an [offline ZIP backup](backup-restore.md#offline-backup-zip).
- **Use a separate Google account** that has no personal files. Scrolla can then only reach that account's Drive.
- **Remove access later** in your [Google Account settings](https://myaccount.google.com/permissions). The files already in your Drive stay there.

## Browse cloud wallpapers

1. Go to **Resources** > **Wallpapers**.
2. Switch the source to **Cloud**.
3. Select the drive and **Root Folder** if you have more than one.

The app downloads thumbnails as you scroll. To reload the list from the cloud, tap **Refresh online wallpapers**. This also clears the cloud browsing cache.

::: tip Faster browsing
For big collections, create an index first. See [Maintenance](#maintenance). Then search and paging are faster and also work offline.
:::

## Move local wallpapers to the cloud {#move-local-wallpapers-to-the-cloud}

1. In the library, select wallpapers on **Local**.
2. Open **Wallpaper actions** and tap **Move to Cloud**.
3. On **Upload to Cloud**, under **Upload to**, select the cloud drive.
4. Optional, under **Tags**:
   - **Upload tag details**: also upload full tag details. Tag names are always uploaded with the wallpaper.
   - **Replace tags in Cloud**: upload tags even if they already exist on the cloud.
5. Tap **Start upload**.

A progress sheet shows the upload. When it finishes, an **Upload report** shows how many wallpapers were migrated, how many failed, and the elapsed time. Tap **Retry failed** to try the failed ones again.

To stop, tap **Cancel** on the progress sheet or in the notification. Wallpapers that are already uploaded stay in the cloud. The others stay on your device.

## Use cloud wallpapers on your device

| Action | Result |
|---|---|
| **Subscribe** | Downloads the wallpaper and keeps it. It stays linked to the cloud. You can add it to playlists. |
| **Remove from device** | Removes the downloaded copy from your device. The cloud copy stays. |
| **Refresh from Cloud** | Downloads the newest tags and settings of a subscribed wallpaper. Tags you changed on this device stay as you set them. |
| **Move to device** | Downloads the wallpaper and turns it into a normal local wallpaper. |

You can also add cloud wallpapers directly to a playlist. The app subscribes them for you.

On **Save to device**, the **Tags** option **Replace tags on this device** replaces your local tags with the tags from the cloud.

## Change a cloud wallpaper's settings or scene {#change-cloud-wallpapers}

A cloud wallpaper brings its own [wallpaper settings](wallpaper-settings.md) and its own wallpaper scene (for example a clock that comes with the wallpaper). Every device that downloads the wallpaper starts with this **cloud version**.

You can change both on your device. In the library, select the wallpaper and tap **Edit settings (override)** to open the wallpaper editor. Then:

- **Settings**: turn on **Use custom settings**.
- **Scene**: tap **Wallpaper scene**.

Your changes are a **device override**. They apply **only on this device**. The cloud copy and your other devices keep the cloud version.

### Keep or drop your changes

When a cloud wallpaper has a device override, you can:

| Action | Where | Result |
|---|---|---|
| **Reset to cloud** | Wallpaper editor, below **Use custom settings** | Removes your settings. The cloud settings apply again. |
| **Update cloud settings** | Wallpaper editor, below **Use custom settings** | Uploads your settings. They replace the cloud settings. |
| **Go back to the cloud scene** | Scene editor, **⋮** menu | Removes your scene. The cloud scene shows again. |
| **Update the cloud scene** | Scene editor, **⋮** menu. Save the scene first. | Uploads your scene. It replaces the cloud scene. |

After an update, your device uses the new cloud version, with no override left.

::: info Other devices
Other devices get the new cloud version the next time they download the wallpaper, or when you tap **Refresh from Cloud**. A device that has its own override keeps showing that override.
:::

::: warning Read-only drives
**Update cloud settings** and **Update the cloud scene** need a drive you can write to. On a read-only drive the update fails, and your changes stay on this device.
:::

### Changes inside a playlist

**Custom animation settings** and **Custom scene** in a playlist change the wallpaper only in that playlist (see [Where settings apply](wallpaper-settings.md#where-settings-apply)). These changes stay on this device, and there is nothing to upload. They also work for ephemeral wallpapers in a Dynamic Playlist: they come back when the playlist downloads the same wallpaper again.

### Backups

- **Device overrides are not in backups.** To keep them, use **Update cloud settings** or **Update the cloud scene**. The cloud version is restored with the wallpaper.
- **Changes inside a playlist are in backups**, including those of Dynamic Playlists.

## Manage a connected drive

Open **Libraries and sources** and tap the drive.

### Account and status

- **Account**: email, folder path and whether the drive is writable.
- **Usage**: how many wallpapers from this drive are kept on your device.
- **Sign in again**: sign in again. Use it when the app shows **Sign-in needed** or **Sign-in expired**.
- **Change folder**: change the folder in your Drive.
- **Remove**: disconnect the drive. Select what happens to subscribed wallpapers:
  - **Keep them on the device**: they become normal wallpapers.
  - **Remove them from the device**: delete the downloaded copies.

  Temporary (Ephemeral) wallpapers of [Dynamic Playlists](dynamic-playlists.md) from this drive are always deleted.

### Maintenance {#maintenance}

| Tool | What it does |
|---|---|
| **Scan** / **Scan again** | Downloads the details of all cloud wallpapers to your device. Search, sorting and paging become faster and work offline. Run **Scan again** after you add wallpapers from another device. |
| **Find look-alikes** | Finds wallpapers that look the same. Scan the library first. See [Find look-alikes](#look-alikes). |
| **Check for missing parts** | Finds wallpapers on the cloud that miss their file, preview, or tags and settings, and helps you fix them. See [Fix wallpapers with missing parts](#missing-parts). |

### Find look-alikes {#look-alikes}

The page shows wallpapers that look alike in groups. Choose how strict the search is:

| Scan | What it finds |
|---|---|
| **Perceptual scan** | Wallpapers with the same overall look. Variants with small changes can show up too. |
| **Finer scan** | Also compares details and colors, and leaves out variants. |

Tap a copy to see it full screen, then swipe through its group. Each copy lists its size, tags and other details. Details in gray are the same for every copy.

For each group, tap **Keep best** to keep the best quality copy, or **Leave as is**. You can also delete single copies. If a group says **May be variants**, compare the pictures before you delete any.

::: warning
Deleting a duplicate from the cloud deletes the file from your Google Drive. You cannot undo this.
:::

### Fix wallpapers with missing parts {#missing-parts}

An upload that stopped halfway can leave a wallpaper incomplete. To fix it:

1. Under **Check for missing parts**, tap **Check**. The check only reads your library. If nothing is missing, the app says so.
2. Each incomplete wallpaper is listed with what is missing: **No file**, **No preview** or **No tags or settings**. Tap **Resolve** to choose a fix. A fix that fits is often picked for you.
3. When every wallpaper has a fix, tap **Confirm and fix**. Nothing changes in your Google Drive before that.

| Fix | When | What it does |
|---|---|---|
| **Make a new preview** | The preview is missing. | Builds the preview from the wallpaper file. |
| **Add tags and settings** | The tags and settings are missing. | Opens the editor. Choose **Safe** or **Sensitive** before you save. Sensitive wallpapers follow your **Sensitive content** setting. |
| **Pick a new file** | The wallpaper file is missing. | Replaces it with a file from your device. Tags and settings stay if they are still there. |
| **Delete what's left** | Always | Deletes the remaining parts from your Google Drive. If the wallpaper file is still there, this deletes the wallpaper itself. The app asks first. You cannot undo this. |
| **Leave for now** | Always | Changes nothing. The wallpaper shows up again at the next check. |

Some fixes download the wallpaper first. The page shows the size, and the app asks before it uses mobile data. If a wallpaper was added less than an hour ago, another device may still be uploading it, so leave it for now. Wallpapers that couldn't be fixed stay on the list, so you can try again.

::: details 🖼️ Screenshot placeholder: `cloud/02-drive-details.png`
The drive details page with Account Details, Usage & Subscriptions and Maintenance.
:::

## Transfer history and settings {#transfer-history-and-settings}

Open the profile panel (**Profile** in the bottom bar), then tap **Transfer history**.

- **Batches**: the report of each migration.
- **Log**: each single upload and download.
- **Settings**:
  - **At once**: how many wallpapers upload or download at the same time (1 to 10, default 2).
  - **Retries**: how many times the app tries a failed transfer again (1 to 10, default 10). `1` means no retry.
  - **Network**: **Any network** or **Wi-Fi only**.
  - **Cancel waiting**: removes waiting transfers. Transfers that already started finish normally.

You can also set these in **Settings** > **Cloud and storage**, under **Transfers**:

- **Uploads and downloads at once** and **Network for transfers** (**Any network** or **Wi-Fi only**).
- **When Wi-Fi drops** (only with **Wi-Fi only**): **Pause** stops running downloads and resumes them later from where they stopped. **Continue** lets them finish on mobile data.
- **Unrestrict network for Dynamic Playlist Batches** (only with **Wi-Fi Only**): [Dynamic Playlist](dynamic-playlists.md) batches download on any connection, including mobile data.

### Running transfers

Open the profile panel, then tap **Transfers in progress**, or tap the transfers icon on the **Transfer history** page. The page lists waiting and running transfers.

- Tap **Cancel transfer** (the ✕ on a row) to cancel one. A waiting transfer is removed. A running download stops. A running upload finishes its file first.
- **Cancel waiting** removes every waiting transfer.
- Tap a row to see its details.

### Mobile data

If transfers are set to **Wi-Fi only** and you start a transfer on mobile data, the app asks **Use mobile data?**. Tap **Continue on Cellular** to use mobile data this time, or **Cancel**.

### Unfinished transfers

If the app closed during a transfer, it asks **Unfinished transfers** the next time you open it:

- **Continue**: continue in the background. A progress bar shows how many are done. If some fail, the app tells you how many, with **Details**.
- **Discard All**: cancel them.

## Storage used by the cloud cache

Thumbnails and temporary downloads use space on your device. Set the limit in **Settings** > **Cloud and storage** > **Cache size limit** (100 MB to 10 GB). **Clean up the cache** on the same page deletes old cached wallpapers, and **Clean up now** does it at once. See the [Settings Reference](settings.md#cloud-storage).

## Custom Repositories

**Libraries and sources** also lists your **Custom API** repositories: public wallpaper websites that you can search and download from. See [Custom Repositories](custom-repositories.md).
