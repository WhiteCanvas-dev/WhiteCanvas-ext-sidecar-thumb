**English** | [日本語](README.ja.md)

# Sidecar Thumbnail

Uses an image that sits next to a video and has the same name (`movie.jpg` for `movie.mp4`) as that video's thumbnail. For libraries where each video already has a cover image.

## What it does

- When WhiteCanvas makes a video's thumbnail, it looks in the same folder for an image and uses it instead of a frame from the video
- Videos with no image get their thumbnail from the video as usual
- The image does not have to be imported. You can keep it out of the list with the source's exclude patterns and it is still used

## Which images are used

For `movie.mp4`, in this order:

1. An image with the same name: `movie.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.bmp`, `.avif`, `.tbn`
2. The name plus a suffix from the settings: `movie-poster.jpg`, `movie-thumb.jpg`
3. A folder image from the settings (off by default): `poster.jpg`, `folder.jpg`

## How to use

1. Install the Extension. Videos imported from now on get their thumbnail from the image next to them.
2. For videos already in the library, select them, right-click, and choose **Regenerate**.
3. To keep the images out of the list, add an exclude pattern under Settings → Sources (for example `*.jpg`, or `D:\video\**\*.jpg` for one folder).

If you add or replace an image later, right-click the video and choose **Regenerate**. Thumbnails set this way are kept when you rebuild all thumbnails.

## Settings

Change these under Settings → Extension → Sidecar Thumbnail.

| Setting | What it controls | Default |
|---|---|---|
| Suffixes after the name | Text that follows the video's name, comma-separated. Tried in order when there is no image with the same name | `-poster, -thumb` |
| Folder image names | Image names (without extension) to use for every video in the folder when a video has no image of its own | (blank) |

## Notes

- A thumbnail you picked yourself (a scene or an image) stays until you choose **Regenerate** for that video
- Only videos are handled. Images and archives are not changed
- An image that cannot be read is skipped and the next candidate is tried. If none can be used, the thumbnail is made from the video

## Permissions

| Permission | Why |
|---|---|
| `media:read` | To look for images next to a video |
| `thumb:write` | To set the thumbnail |
