# City Orchestra

Paint a tiny city and hear it play. City Orchestra is a self-contained React musical city builder: every tile adds a voice to a looping, scale-aware composition. All city art is drawn on a responsive HTML canvas, and all sound is synthesized in the browser with Tone.js.

## Features

- Responsive 16 × 10 desktop grid and 8 × 12 narrow-phone grid, with drag painting, right-click erase, and a dedicated eraser.
- Nine musical objects: house, tower, tree, river, road, lamp, bird, factory, and fountain park.
- Five weather palettes and scales, four times of day, tempo and volume controls, mute, and play/pause.
- Synthesized instruments, a looping step sequencer, animated playhead, object reactions, rain/snow particles, and live skyline visualizer.
- Random City and Surprise me, shareable URL hash, and canvas PNG export.
- Desktop shortcuts: `1`–`9` choose the corresponding object; `Space` starts, pauses, or resumes playback.
- No server, API keys, or image assets. Audio begins only after the user presses the start button to comply with browser audio policies.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with `npm run build`; preview it with `npm run preview`.

## Deploy on Vercel

1. Put this project in a Git repository and import that repository in Vercel.
2. Select **Vite** (or use the detected defaults).
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Deploy. No environment variables are needed.

The app is a static client-side site; its state is shared in the URL hash, so no rewrite or server function is required.

## Prompt

_Fill in your prompt here._

## Manual tests

- [ ] Start the orchestra from the start screen; confirm the playhead advances and notes are audible after the first tap.
- [ ] Paint each object type, including dragging a river and painting while playback runs; confirm every object has a distinct visible and audible reaction.
- [ ] Erase with the eraser and right-click on desktop; confirm other tiles remain intact.
- [ ] Switch through all weather and time options; listen for scale/timbre changes and inspect the sky, lighting, and weather particles.
- [ ] Adjust tempo and volume, mute/unmute, pause, and resume; confirm the sequencer follows each change.
- [ ] Add roads and nearby buildings; listen for the moving car bass notes.
- [ ] Use Random city and Surprise me.
- [ ] Share a city, open the copied URL in a fresh tab, and confirm its arrangement, weather, time, and tempo load.
- [ ] Download PNG and open the resulting image.
- [ ] Check a desktop viewport and a narrow phone viewport; confirm the grid switches size and the bottom tool palette remains usable without horizontal scrolling.
- [ ] Use `1`–`9` and `Space` on desktop.
