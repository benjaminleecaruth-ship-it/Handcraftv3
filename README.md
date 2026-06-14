# Handcrafted Records Premium

Premium cinematic 2.5D rebuild of the Masters of Scale listening room.

This is a fresh React + Vite site. It does not depend on the old blurry Reid/cat PNG sprites. The main set, Reid, the cat, records, signage, and machine are rebuilt as crisp scalable SVG/CSS/React art so the site can hold up on desktop screens without the pasted-on JPEG look.

## What is included

- Fresh React + Vite app
- Desktop-first 16:9 cinematic stage
- Vector/CSS exterior storefront, door transition, and interior listening room
- Rigged SVG Reid-inspired shopkeeper with pose/state animation
- Rigged SVG orange shop cat with patrol, sit, purr, and sleep states
- Integrated 6 song MP3s
- Integrated ambience loop
- Integrated 389-entry `ideas_tagged.json`
- Offline client-side crate search
- Pick One For Me interaction
- Search The Stacks interaction
- Lyric bubbles while records play
- Mute button
- Escape key modal closing
- Reduced-motion support
- Vercel-ready static build

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Framework preset: `Vite`.
4. Build command: `npm run build`.
5. Output directory: `dist`.

## Project structure

```txt
handcrafted-records-premium/
├── public/
│   ├── records/
│   │   ├── ambience.mp3
│   │   ├── the-knock.mp3
│   │   ├── i-said-good.mp3
│   │   ├── fifty-people.mp3
│   │   ├── klezmer-for-the-machines.mp3
│   │   ├── hush-now.mp3
│   │   └── four-nos-and-yes.mp3
│   └── models/
│       └── README.md
├── src/
│   ├── components/
│   ├── data/
│   │   ├── ideas_tagged.json
│   │   └── records.js
│   ├── hooks/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Design notes

The v1 problem was not just low resolution. It was compositing: flat PNGs sitting on top of a flat background with mismatched perspective, poor alpha edges, and only pose swaps. This version avoids that by rebuilding the scene as a layered 2.5D stage with:

- matching coordinate system
- no `object-fit: cover` background crop
- no black-matte sprite halos
- rigged vector characters
- counter occlusion
- contact shadows
- perspective-aware record placement
- staged motion sequences

## Future 3D upgrade path

A true Sims-style version would require rigged GLB models for Reid and the cat. This app keeps a `public/models` folder ready for that path, but the current version is intentionally optimized for a polished 2.5D desktop demo.
