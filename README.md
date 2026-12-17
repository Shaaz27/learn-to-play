# Learn to play

A free, beginner-friendly web app for learning guitar, piano, violin, ukulele, drums and recorder.

- Playable instruments: fretboards, a piano keyboard, a recorder fingering chart and a drum kit with a beat sequencer
- Chords, scales, chord progressions and easy songs that light up as they play
- An 8-step lesson path for every instrument, with progress saved on your device
- A metronome with tap tempo, and an ear training quiz

All sounds are made in the browser, so there are no audio files and no server.

## Install it

Open the website, then:

- **Android / Chrome / Edge:** tap **Install app** in the header (or browser menu, then *Install app*).
- **iPhone / iPad (Safari):** tap Share, then *Add to Home Screen*.
- **Mac / Windows / Linux (Chrome or Edge):** click the install icon in the address bar.

After the first visit it works offline.

## Host it yourself

It is a static site: `index.html`, `manifest.webmanifest`, `sw.js` and `icons/`. Any static host works (GitHub Pages, Netlify, Cloudflare Pages). On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.

When you change the app, bump `CACHE` in `sw.js` (for example `learn-to-play-v2`) so installed copies update.
