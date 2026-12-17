# Learn to play

A free, beginner-friendly web app for learning guitar, piano, violin, ukulele, drums and recorder.

- Realistic, playable instruments: an acoustic guitar, a grand piano keyboard, a violin with finger tapes, a koa ukulele, a five-piece drum kit and a wooden recorder whose holes you cover yourself
- Recorded instrument sounds (drums are synthesised)
- A guided teacher: 48 step-by-step lessons (8 per instrument) that tell you what to play, light up where, and check every note, chord, strum and drum beat
- Chords, scales, chord progressions and easy songs that light up as they play
- A lesson path with progress saved on your device, a metronome with tap tempo, a drum beat grid and an ear training quiz

## Install it

Open the website, then:

- **Android / Chrome / Edge:** tap **Install app** in the header (or browser menu, then *Install app*).
- **iPhone / iPad (Safari):** tap Share, then *Add to Home Screen*.
- **Mac / Windows / Linux (Chrome or Edge):** click the install icon in the address bar.

After the first visit it works offline.

## Host it yourself

It is a static site: `index.html`, `manifest.webmanifest`, `sw.js` and `icons/`. Any static host works (GitHub Pages, Netlify, Cloudflare Pages). On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.

When you change the app, bump `CACHE` in `sw.js` (for example `learn-to-play-v2`) so installed copies update.

## Credits

Recorded instrument sounds come from the FluidR3 GM SoundFont by Frank Wen, as packaged by [gleitz/midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts), licensed under [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/). The files in `sounds/` are unmodified.
