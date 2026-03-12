## YouTube Title Grabber (Firefox)

YouTube Title Grabber is a small Firefox extension that scans the current YouTube page and collects the titles of all visible videos so you can quickly copy them to your clipboard (one title per line).

The extension works on:

- **YouTube watch pages** (single video)
- **YouTube search results**
- **Channel pages and playlists**

From the popup you can:

- **Grab titles**: Scan the active YouTube tab for video titles.
- **See results**: View the list of titles in the popup.
- **Copy to clipboard**: Copy all collected titles as newline‑separated text.

---

## Project structure

- **`manifest.json`**: Firefox/Chrome manifest v3 configuration.
- **`popup.html` / `popup.js`**: The extension popup UI and logic for grabbing and copying titles.
- **`content-script.js`**: Injected into YouTube pages, reads video titles and responds to messages from the popup.
- **`icons/`**: Extension icons used in the browser toolbar.

---

## Loading as a temporary extension in Firefox

1. **Open Firefox**.
2. In the address bar, go to: `about:debugging`.
3. In the left sidebar, click **"This Firefox"**.
4. Under **"Temporary Extensions"**, click **"Load Temporary Add-on…"**.
5. In the file picker, navigate to this project folder (`youtube-title-grabber`) and select **`manifest.json`**.
6. The extension should now appear in the list and its icon should be visible in the toolbar.

> **Note**: Temporary extensions are removed when Firefox is closed. You will need to repeat these steps each time you restart Firefox.

---

## Using the extension

1. Open a **YouTube page** (video, search results, channel, or playlist).
2. Click the **YouTube Title Grabber** icon in the Firefox toolbar to open the popup.
3. Click **"Grab titles"**.
   - The popup will show a status message like **"Scanning page..."** and then list all titles it found.
4. Review the list in the popup.
5. Click **"Copy titles"** to copy all titles to your clipboard (one per line).
6. Paste the titles wherever you need them (e.g. text editor, spreadsheet, note app).

If you see the message **"Could not read titles from this page. Open a YouTube page and try again."**, make sure:

- The active tab is actually on `youtube.com` or `www.youtube.com`.
- The page has finished loading and the videos are visible.

---

## Development notes

- The popup script (`popup.js`) uses the **WebExtensions `browser.tabs` API** to send a `GET_YOUTUBE_VIDEO_TITLES` message to the active tab.
- The content script (`content-script.js`) should listen for that message, collect titles from the DOM, and respond with an object like:

```javascript
{ titles: ["Video title 1", "Video title 2", "..."] }
```

If you modify any files, you usually need to:

- **Reload the temporary extension** from `about:debugging` (click **"Reload"** next to the extension), and
- **Refresh the YouTube tab** you are testing on.

