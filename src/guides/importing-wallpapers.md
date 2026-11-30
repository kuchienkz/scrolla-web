---
icon: file-import
order: 4
date: 2026-10-23
category:
  - Guides
tag:
  - wallpapers
  - import
---

# Importing Wallpapers

Before you can use an image or video, you import it into Scrolla Wallpaper. The app copies the file into its [Working Directory](configurations/working-directory.md), so you can delete or move the original later.

## Supported files

- **Images**: PNG, JPG/JPEG, BMP, WEBP and GIF.
- **Videos and animations**: MP4, MKV, WEBM and animated GIF.

Images can have any size. Wide and tall images work best, because Scrolla scrolls across them instead of cropping.

## Import wallpapers

1. Tap **Resources** in the bottom bar.
2. Tap the round menu button in the bottom-right corner.
3. Tap **Add wallpapers**.
4. Select the files. You can select many files at once. To select more than one, long-press the first file, tap the others, then tap **Select**.
5. The app asks **Check for duplicates?** Tap **Confirm** to check, or **Cancel** to skip the check. See [Duplicate check](#duplicate-check) below.
6. The **New wallpapers** editor opens with one tab per file. Pick **SFW** or **NSFW** under **Content safety** for each wallpaper. You can also add tags and settings. See [The wallpaper editor](#the-wallpaper-editor).
7. Open the menu (top-right) and tap **Save**.

A progress window shows while the app copies the files. Large imports can take some time. Keep the app open until it finishes.

![The Resources tab with the bottom-right menu open](/assets/images/guides/import/01-add-wallpapers-menu.png)

## Import wallpapers with metadata files

Some download tools save a JSON "sidecar" file next to each image. The sidecar file contains tags. Scrolla can read these tags for you.

1. On the **Resources** tab, open the bottom-right menu.
2. Tap **Add wallpapers with metadata**.
3. Select the media files **and** their JSON files together.
4. Continue as in a normal import.

### How Scrolla matches a JSON file to a wallpaper

For a wallpaper named `sunset.jpg`, Scrolla looks for one of these files:

- `sunset.jpg.json`
- `sunset.json`
- `sunset.info.json`
- `sunset.meta.json`
- `sunset_metadata.json`

It first looks in the files that you selected, then in the same folder as the wallpaper. If you select exactly one wallpaper and one JSON file, Scrolla uses that JSON file.

### What Scrolla reads from the JSON file

- **Tags** from a field such as `tags`, `tag_string`, `tag_string_general`, `keywords`, `categories` or `labels`. A tag list can be a list of words, or one text with commas or spaces between the tags.
- **Settings** from a `configuration` or `config` field, if the file was made by Scrolla.
- **3D mode** from an `is_3d` field.

### Unmapped tags

If the JSON files contain tags that do not exist in your library yet, the app shows **Unmapped Sidecar Tags**:

- **Import Directly**: keeps the tags as plain text on the wallpapers.
- **Map Tags**: opens **Missing Tag Mapping**. For each new tag, select one option:
  - **New**: create it as a new tag in a dataset and category.
  - **Alias**: link it to a tag that already exists, so both names mean the same tag.
  - **Discard**: remove the tag from the imported wallpapers.

  To handle many tags at once, use **Batch Assign All New Tags** and **Apply To All (Create)**. Tap **Confirm & Save** when you are done.

More about tags: [Tags & Datasets](tags-and-datasets.md).

::: details 🖼️ Screenshot placeholder: `import/02-missing-tag-mapping.png`
The Missing Tag Mapping dialog with the New / Alias / Discard options for one tag.
:::

## Duplicate check {#duplicate-check}

When the app asks **Check for duplicates?** and you tap **Confirm**, it can compare the new files with your library. It compares the picture content, so it finds copies even if the file names are different.

If it finds duplicates, a list opens. For each pair you can select:

- **Keep Existing (Discard Incoming)**: keep the copy that is already in your library.
- **Keep Incoming (Replace Existing)**: replace the library copy with the new file.
- **Keep Both**: import the new file as an extra copy.

Buttons at the top apply one choice to all pairs: **Keep Existing Wallpapers**, **Keep Incoming Wallpapers** or **Keep All Wallpapers**.

If you discard all new files, the app shows **Import Skip**. Nothing was imported.

## The wallpaper editor {#the-wallpaper-editor}

The editor opens after every import. It also opens when you edit wallpapers later.

| Option | What it does |
|---|---|
| **Content safety** | Required. Pick **SFW** or **NSFW**. NSFW wallpapers are hidden or blurred in previews. See [Content Safety Tag](../legals/content-safety-tag.md). |
| **Edit tags** | Add or remove tags for this wallpaper. |
| **Copy from…** | Copy tags from **Existing wallpaper(s)** in your library, from the **Clipboard** (tags you copied with **Copy Tags** in the image viewer), or from another wallpaper in the same import. |
| **3D picture** | Show this wallpaper as a 360° view. Use it only for equirectangular or panorama images and videos. |
| **Use custom settings** | Give this wallpaper its own [Wallpaper Settings](wallpaper-settings.md), [Animations](animations.md) and, for videos, [Audio](wallpaper-settings.md#audio). |
| **Wallpaper scene** | Give this wallpaper its own [scene](scenes.md), for example a clock that shows only with it. Available after the wallpaper is saved. |

### Edit many wallpapers at once

If you import many wallpapers, open the menu (top-right) and tap **Edit all together**, then **Confirm**. The tags, content safety and settings that you set now apply to all wallpapers in the import.

- **Add a tag to all…** (in the menu) adds a tag to every wallpaper.
- **Edit shared tags** changes the tags that all wallpapers share. Tags only some wallpapers have stay as they are.
- **Edit one by one** (in the menu) goes back to one tab per wallpaper.

::: warning
**Edit all together** resets the settings that you already set for each wallpaper.
:::

![The New wallpapers editor with the 3D picture switch, Use custom settings and the tag section](/assets/images/guides/import/03-wallpaper-editor.png)

To cancel the whole import, tap **Cancel Import**.

## Next steps

- [Managing Your Wallpaper Library](managing-wallpapers.md)
- [Playlists](playlists.md)
