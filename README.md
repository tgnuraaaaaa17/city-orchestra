# City Orchestra

Paint a tiny city and hear it play. City Orchestra is a self-contained React musical city builder: every tile adds a voice to a looping, scale-aware composition. All city art is drawn on a responsive HTML canvas, and all sound is synthesized in the browser with Tone.js.

**Live app:** https://tgnuraaaaaa17.github.io/city-orchestra/

## Features

- Responsive 16 × 10 desktop grid and 8 × 12 narrow-phone grid, with drag painting, right-click erase, and a dedicated eraser.
- Nine musical objects: house, tower, tree, river, road, lamp, bird, factory, and fountain park.
- Five weather palettes and scales, four times of day, tempo and volume controls, mute, and play/pause.
- Synthesized instruments, a looping step sequencer, animated playhead, object reactions, rain/snow particles, and live skyline visualizer.
- Procedurally generated, different Random Cities and Surprise me, shareable URL hash, and canvas PNG export.
- Desktop shortcuts: `1`–`9` choose the corresponding object; `Space` starts, pauses, or resumes playback.
- No server, API keys, or image assets. Audio begins only after the user presses the start button to comply with browser audio policies.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with `npm run build`; preview it with `npm run preview`.

## Deploy on GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml` and publishes the `dist` folder to GitHub Pages. The Vite base path is configured for this repository. The live site is at https://tgnuraaaaaa17.github.io/city-orchestra/.

The app is a static client-side site; its state is shared in the URL hash, so no rewrite or server function is required.

## Deploy on Vercel

Import the GitHub repository in Vercel and use the detected Vite settings: `npm run build` and `dist`. No environment variables are needed.

## Prompt

```text
You are a senior creative front-end engineer. Build a complete, original, production-ready React application called "City Orchestra": a musical city builder where the user paints a tiny city on a grid and the city plays itself as music.

TECH STACK
- React 18 + Vite, JavaScript (or TypeScript), Tailwind CSS.
- Tone.js (npm package) for all audio. Rendering via HTML Canvas (or SVG) with requestAnimationFrame.
- No backend, no API keys, no external assets: all graphics are drawn in code, all sounds are synthesized.

CORE CONCEPT
- A 16x10 grid (responsive: 8x12 on narrow phones). The user picks a tool from a palette and taps/clicks/drags to place objects. Right-click, long-press or an eraser tool removes them.
- A glowing "sun/moon playhead" sweeps over the grid left to right in a loop (like a step sequencer). When it crosses an object, that object plays a note. The row decides the pitch (higher on screen = higher note), always snapped to the current musical scale so it never sounds bad.

OBJECTS (each is a different instrument + distinct visual)
- House: soft marimba/pluck chord.
- Skyscraper: deep warm pad, taller buildings give lower notes.
- Tree: gentle flute/bell, leaves sway when it plays.
- River (drag to draw): flowing arpeggio, animated water.
- Road + Car: cars actually drive along connected roads, and each car plays a rhythmic bass note when passing grid cells with objects next to the road.
- Street lamp: sparkly high chime, only glows at dusk and night.
- Bird: random delicate high notes, flies around when triggered.
- Factory: percussive industrial kick/hat rhythm with smoke particles.
- Park fountain: shimmering glissando.
Every note triggers a visible reaction: pulse, bounce, floating note particles, light bloom.

WEATHER (switchable, affects both visuals and music)
- Sunny: major scale, bright tone, tempo 110.
- Rain: minor pentatonic, slower tempo, reverb increased, falling rain particles and rain-drop sounds as extra percussion.
- Snow: lydian/dreamy scale, long reverb, soft bell timbre, snowflakes.
- Storm: dark minor scale, distorted bass, lightning flashes with thunder rumble synced to the beat.
- Fog: whole-tone scale, low-pass filter, muffled sound and hazy visuals.

TIME OF DAY (slider or buttons: dawn, day, sunset, night)
- Smoothly interpolated sky gradient, lighting, shadows, window lights turning on at night, stars at night, sun/moon as playhead.
- Changes the instrument timbre and the octave range, e.g. night = softer, lower, more ambient; day = brighter and faster.

EXTRA FEATURES
- BPM slider, master volume, mute, play/pause.
- "Random City" button that generates a nice pre-composed city.
- "Surprise me" button that changes weather and time randomly.
- Save/share: encode the city into the URL hash so any link opens the same city. Also a "Download PNG" button for a screenshot of the canvas.
- Live audio visualizer (Tone.js Analyser) shown as a glowing skyline equalizer at the bottom.
- Handle browser audio autoplay policy: a clear "Tap to start the orchestra" start screen.
- Keyboard shortcuts on desktop (1-9 tools, space = play/pause).

DESIGN
- Stunning, polished, modern look: stylized pixel/isometric-like flat art with rich gradients, glow, soft shadows, smooth animations. Cohesive color palette that adapts to time of day and weather.
- Beautiful UI: glassmorphism tool palette, clear icons (draw them or use emojis/lucide-react), tooltips, smooth transitions.
- Fully responsive: works great on phones (touch drag to paint, bottom toolbar) and desktops (sidebar). No horizontal scrolling. Canvas scales with devicePixelRatio and stays crisp.

CODE QUALITY
- Clean structure: components/, audio/, engine/, hooks/, utils/. Separate the audio engine, the render loop and the React UI.
- Performance: 60fps, no memory leaks, dispose Tone.js nodes on unmount, limit polyphony.
- No placeholders, no TODOs: every button and feature must really work.

DELIVERABLES
1. Full source code of every file with its path.
2. package.json with all scripts.
3. A README.md with: project description, features list, how to run locally, how to deploy on Vercel, and a section "Prompt" (leave it for me to fill in).
4. Short list of manual tests I should do to verify everything works.

Before writing code, briefly plan the architecture, then output all the files completely.
```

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
