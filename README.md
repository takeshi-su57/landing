# LuckyPlans landing page

The public LuckyPlans site is a standalone React and Vite app.

## Local development

Use Node.js 22.13 or newer and pnpm 11.5.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:5173. The "Sign in" buttons lead to the app. To point them
somewhere else, set `VITE_APP_URL` in `.env.local` before starting Vite or
building.

```sh
pnpm lint
pnpm type-check
pnpm test
pnpm build
```

## Pitch videos

The Pitch section plays the films in `public/pitch`. Each cut is three files
with the same name: the MP4, a poster frame (`.jpg`, 1280 by 720) and English
captions (`.vtt`). The cuts are listed in `src/components/landing/PitchSection.tsx`.

To replace a film, copy the new MP4 over the old file, convert its `.srt`
captions to WebVTT, and cut a new poster frame, for example:

```sh
ffmpeg -ss 13 -i pitch-90s.mp4 -frames:v 1 -vf scale=1280:-1 -q:v 4 pitch-90s.jpg
```

Pick a poster frame that shows sample data only.

Keep the MP4s web-ready: H.264 with AAC sound and the index at the start of the
file (`-movflags +faststart`), so playback begins before the download ends.

## Docker

```sh
docker build -t luckyplans/landing:latest .
docker run --rm -p 8080:8080 luckyplans/landing:latest
```

Set `VITE_APP_URL` with a Docker build argument to bake a different sign-in
destination into the static bundle.
