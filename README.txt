ELLION MEDIA PLAYER — FIRST WORKING VERSION
==========================================

What it does
- Opens local audio and video files from your Chromebook.
- Provides play/pause, previous/next, seek, volume, speed and fullscreen controls.
- Supports drag-and-drop file selection.
- Keeps media local; files are not uploaded.
- Caches the application shell for offline use after the first successful load.

IMPORTANT FORMAT NOTE
Playback depends on ChromeOS/Chrome's built-in media codecs. MP4 (H.264/AAC), WebM, MP3 and WAV are commonly supported. Some MKV, AVI, FLAC and other files may not play. This first version is not a full VLC codec replacement.

RUN ON CHROMEBOOK (recommended)
1. Enable Linux development environment in Chromebook Settings if it is not already enabled.
2. Extract this ZIP into your Linux files.
3. Open the Linux Terminal and change into the extracted folder, for example:
   cd ~/ellion-media-player
4. Start a local web server:
   python3 -m http.server 8000
5. In Chrome, open:
   http://localhost:8000
6. Use Chrome's install icon in the address bar or menu > Install page as app, if offered.

OFFLINE USE
Open the app once while the local server is running so the service worker can cache its files. Keep the project folder and local server available when launching it this way. For a more seamless standalone install, the next release can package it as a Linux desktop app.

NOTE
A browser page cannot permanently scan your entire Chromebook or access all folders automatically. Select files when you want to play them. The current playlist is session-only and resets when the page is closed.
