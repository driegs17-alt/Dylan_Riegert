# FAÇADES poster videos

Renders each poster "building itself" as a 6.5 s, 1080 × 1350 MP4 for Instagram
and other social posts. Uses the same sketch as the site (`assets/js/facades-street.js`),
so the last frame matches the print.

```
python3 -m http.server 4001                     # from the repo root
node tools/poster-video/render.js ~/Desktop/facades-videos
```

Needs Node with Playwright and ffmpeg. This folder is not published with the site.
