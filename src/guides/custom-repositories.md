---
icon: magnifying-glass
order: 17
date: 2026-12-28
category:
  - Guides
tag:
  - cloud
  - custom-repository
---

# Custom Repositories

A **Wallpaper source** (in the app: **Wallpaper source** or **Custom API**) is a public wallpaper website with an API that you can search by tags. Add it by its URL, search it inside Scrolla, and download the pictures you like into your library.

Custom Repositories are **read-only**: Scrolla never uploads anything to them. Downloaded pictures become normal local wallpapers.

::: warning You choose the source
Scrolla does not come with a list of websites, and the developer does not review them. Custom Repositories are run by other people. You are responsible for what you download. See the [Terms and Conditions](../legals/terms_conditions.md).
:::

## Add a Custom Repository

1. Go to **Settings** > **Cloud and storage** > **Libraries and sources**.
2. Tap **+**, then tap **Custom API**.
3. Enter the **Source URL**, for example `https://example.org`.
4. Optional: enter a **Name**.
5. Optional, under **Login**: your **User name or user ID** and your **API key or password hash**. Some websites give more results to users who log in.
6. Tap **Test connection**. The app finds out which kind of API the website uses, then runs one test search.
7. Tap **Save**.

Your key is stored encrypted on this device only. It is never part of a backup.

::: details 🖼️ Screenshot placeholder: `custom-repositories/01-add-repository.png`
The Custom Cloud Wallpaper Repository page with the URL, login fields and the Test Connection button.
:::

### Search & Content Filter {#search-content-filter}

| Setting | What it does |
|---|---|
| **Tags sent per search** | How many search terms go to the website in one request (default **2**, or **No limit**). Many websites refuse more. The other tags filter the results on your device. |
| **Must not have these tags** | Pictures with one of these tags are hidden. They are sent as `-tag` while the request has room, else filtered on your device. Suggestions come from the website. |
| **Hide AI-generated content** | Hides pictures with an AI-generated tag. The list of these tags is in **Settings** > **Appearance and content** > **AI-generated tags**. |

Filtering on your device works on each page of results, so a rare tag can leave pages empty. The app then loads the next pages, up to 5 at a time, then shows **Load more**.

### Advanced

| Setting | What it does |
|---|---|
| **API format** | The kind of API. Tap **Detect** to let the app find it, or select it yourself when detection fails. |
| **User agent (optional)** | The name the app sends to the website. Change it only when the website asks for it. |
| **Password hash helper** | Some websites log in with a salted hash of your password. Enter your password and the **Salt template** the website documents (with `{password}` where the password goes), then tap **Fill in hash**. The password itself is not stored. |

If the app says that no supported API answered, check the URL, or select the **API format** under **Advanced**.

## Browse and search

1. Go to **Resources** > **Wallpapers**.
2. At the top, switch the source to **Custom**.
3. Tap the repository icon (the website's icon) left of the search bar to choose a repository.
4. Type tags in the search bar, with spaces between them. Put `-` before a tag to exclude it, for example `sunset -city`. Put `~` before tags to accept any of them, for example `~sea ~lake`.

Only the first tags go to the website (**Tags sent per search**, see [above](#search-content-filter)): terms with `:` (such as `order:score`) first, then plain tags in the order you typed them, then `~` tags (all of them or none), then `-` tags. The other tags filter the results on your device.

Filters:

- **Fits screen**: only pictures with about the same shape as your screen.
- **Shape**: **Portrait**, **Landscape** or **Wide (panorama)**.
- **Minimum size**: hide small pictures.

Pictures that are already in your library show **In your wallpapers**. Scroll down to load more, or tap **Load more**.

::: info Content filter
Some results are hidden by a content filter. Pictures that are not rated for all ages get the [NSFW tag](../legals/content-safety-tag.md) when you download them.
:::

## Look at a picture

Tap a picture to open it. Swipe, or tap the arrows, to go to the next or previous picture. Near the end of the loaded pictures, the next page loads without leaving the viewer. When you close the viewer, the grid shows the last picture you looked at in its top row.

- **Double tap** to zoom in where you tapped. Double tap again to zoom out.
- **GIF**, **WebP**, **Video** and **AI** labels at the top right tell what the picture is. Tap a label to see the tags it comes from.
- Videos and animated pictures have a play button and a slider to move through them.
- **Show screen frame** shows which part of the picture fits your screen.
- Its tags are listed by category. Tap a tag to search for it.
- **Open the original page** opens the picture's page on the website.
- **Download** adds it to your library.
- **Save to Downloads** saves the original file to your phone's **Downloads** folder, without adding it to your library.
- A badge at the top shows when the picture is already in your wallpapers, in your Cloud library, or still downloading. Tap it to read what it means.

## Download many pictures

1. Long-press a picture to start selecting. Tap more pictures to add them. **Select loaded** selects every loaded picture.
2. Tap **Download**.

The pictures become local wallpapers, with their tags. You can use them in playlists like any other wallpaper.

If cloud transfers are set to **Wi-Fi only** and you are on mobile data, the app asks first.

### Follow your downloads

Open the actions menu at the top of the browser and tap **Downloads**. The newest download is on top. Each one shows how much has arrived and how fast. Cancel one that is waiting, or retry one that failed. The same menu has **Select loaded**, your bookmark and the **Request log**.

## Add pictures to a playlist directly

When you add wallpapers to a playlist, the **Custom** source is also there. Select pictures and confirm: the app downloads them and adds them to the playlist.

## Edit or remove a repository

Open **Libraries and sources** and tap the repository, or tap **Edit source** (the settings icon right of the search bar) in the browser. New repositories are added only in **Libraries and sources**.

- **Forget saved key** removes your stored key.
- **Remove** removes it from the app. Wallpapers that you downloaded stay in your library.

Custom Repositories are part of your [backups](backup-restore.md), without their keys. After a restore, enter the key again.
