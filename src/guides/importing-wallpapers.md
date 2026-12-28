---
icon: file-import
order: 4
date: 2026-12-28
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
4. Select the files. You can select many files at once.
5. The app asks **Check for duplicates?** See [Duplicate check](#duplicate-check) below.
6. The **New wallpapers** editor opens. Add tags and settings if you want. See [The wallpaper editor](#the-wallpaper-editor).
7. Tap **Save**.

A progress window shows while the app copies the files. Large imports can take some time. Keep the app open until it finishes.

::: details 🖼️ Screenshot placeholder: `import/01-add-wallpapers-menu.png`
The Resources tab with the bottom-right menu open.
:::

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

If the JSON files contain tags that do not exist in your library yet, the app shows **New tags found**:

- **Add as they are**: keeps the tags as plain text on the wallpapers.
- **Sort tags**: opens **Choose a tag to link**. For each new tag, select one option:
  - **New**: create it as a new tag in a dataset and category.
  - **Other name**: link it to a tag that already exists, so both names mean the same tag.
  - **Discard**: remove the tag from the imported wallpapers.

  To handle many tags at once, use **Sort all new tags at once** and **Apply to all (add as new)**. Tap **Confirm and save** when you are done.

More about tags: [Tags & Datasets](tags-and-datasets.md).

::: details 🖼️ Screenshot placeholder: `import/02-missing-tag-mapping.png`
The Missing Tag Mapping dialog with the New / Alias / Discard options for one tag.
:::

## Duplicate check {#duplicate-check}

When the app asks **Check for duplicates?**, it can compare the new files with your library. It compares the picture content, so it finds copies even if the file names are different. If you pick the same file twice, it is added once.

If it finds look-alikes, a list opens with both pictures side by side, marked **Yours** and **New**. Look closely when it says **Looks the same, but small details may differ**: the new picture can be a variant, for example the same scene with other clothes. For each pair you can select:

- **Keep yours (drop the new one)**: keep the copy that is already in your library.
- **Keep the new one (replace yours)**: replace the library copy with the new file.
- **Keep both**: import the new file as an extra copy.

Buttons at the top apply one choice to all pairs: **Keep the ones you have**, **Keep the new ones** or **Keep all**.

If a library copy can't be replaced, the app tells you and adds the new file as an extra copy.

If you discard all new files, the app shows **Nothing added**. Nothing was imported.

## The wallpaper editor {#the-wallpaper-editor}

The editor opens after every import. It also opens when you edit wallpapers later.

| Option | What it does |
|---|---|
| **Edit tags** | Add or remove tags for this wallpaper. |
| **Copy from…** | Copy tags from **Other wallpapers** in your library, from the **Clipboard** (tags you copied with **Copy tags** in the image viewer), or from another wallpaper in the same import. |
| **3D picture** | Show this wallpaper as a 360° panorama. Use it only for equirectangular or panorama images and videos. |
| **Use custom settings** | Give this wallpaper its own [Wallpaper Settings](wallpaper-settings.md), [Animations](animations.md), [Controls](wallpaper-settings.md#wallpaper-controls) and, for videos, [Audio](wallpaper-settings.md#audio). |
| **Wallpaper scene** | Give this wallpaper its own [scene](scenes.md), for example a clock that shows only with it. Available after the wallpaper is saved. |

### Edit many wallpapers at once

If you import many wallpapers, tap **Edit all together**. In bulk mode, the tags and settings that you set apply to all wallpapers in the import.

- **Add a tag to all…** adds a tag to every wallpaper.
- **Edit shared tags** changes the shared tag list.

::: warning
Switching to the bulk editor resets the tags and settings that you already set for each wallpaper.
:::

::: details 🖼️ Screenshot placeholder: `import/03-wallpaper-editor.png`
The New Wallpaper(s) editor with the tag section, 3D Rendering switch and Override Default Configuration.
:::

To cancel the whole import, tap **Cancel Import**.

## Next steps

- [Managing Your Wallpaper Library](managing-wallpapers.md)
- [Playlists](playlists.md)
