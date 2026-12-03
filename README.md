# YouTube to Brave

A Firefox extension for macOS that opens YouTube videos in [Brave](https://brave.com) instead of Firefox. Brave blocks YouTube ads, and seeking around in a video is much faster there than on Invidious. The YouTube link is also copied to your clipboard, so it's easy to share.

## How it works

1. You click a YouTube video link in Firefox (`youtube.com/watch`, `youtu.be`, `/shorts/` or `/embed/`).
2. The extension stops the page from loading, copies `https://www.youtube.com/watch?v=…` to your clipboard and opens an `openinbrave://watch?v=…` link.
3. Firefox asks whether to open the link with **OpenInBrave**, the same kind of prompt you get for Figma or Zoom links. Tick *Always allow* and you won't be asked again.
4. OpenInBrave opens the video in Brave and quits straight away. Firefox goes back to the page you were on, or closes the tab if it was opened just for the video.

OpenInBrave is a tiny AppleScript app. It doesn't run in the background: macOS starts it only when an `openinbrave://` link is opened, and it quits as soon as it has passed the link to Brave. It accepts only plain YouTube video IDs and ignores anything else.

If the helper isn't installed, the page that opens offers a link to watch the video on [inv.nadeko.net](https://inv.nadeko.net) instead.

## Setup

### 1. Install the helper app (once)

```bash
./helper/install.sh
```

This builds `~/Applications/OpenInBrave.app` from [helper/OpenInBrave.applescript](helper/OpenInBrave.applescript) and registers the `openinbrave://` link type with macOS. Requires Brave installed as `Brave Browser`.

To uninstall, delete `~/Applications/OpenInBrave.app`.

### 2. Install the extension

**Permanently (recommended).** Firefox removes temporary add-ons on every restart, and release Firefox only installs add-ons that Mozilla has signed. Signing is free:

1. Zip the extension files (the helper isn't part of the extension):
   ```bash
   zip -r youtube-brave.zip manifest.json background.js open.html open.js icons
   ```
2. On [addons.mozilla.org/developers](https://addons.mozilla.org/developers/), choose **Submit a New Add-on** → **On your own**. This signs the add-on without listing it publicly; automated checks usually finish within minutes.
3. Download the signed `.xpi` and drag it into Firefox.

For new versions, bump `version` in [manifest.json](manifest.json), then on the developer hub open the add-on and choose **Upload New Version**.

**Temporarily (for development).**

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on** and select `manifest.json`.

## Files

| File | Purpose |
| --- | --- |
| [background.js](background.js) | Catches YouTube video links and sends them to `open.html` |
| [open.html](open.html), [open.js](open.js) | Copies the link to the clipboard, opens it in Brave, then closes or goes back |
| [helper/](helper/) | The OpenInBrave app source and its install script |

## Changelog

### 1.0
- Initial release: open YouTube videos in Brave via the OpenInBrave helper app and copy the YouTube link to the clipboard
- Invidious is offered as a fallback link

This extension replaces the earlier "YouTube to Invidious Redirector" (`@youtube-invidious`) from this repository. It has a new add-on ID, so uninstall the old one in `about:addons`.
