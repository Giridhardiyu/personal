# For Chinni ♡ — apology website

A responsive, animated React + TypeScript love-note website with eight sections:
1. Welcome and gentle question
2. Personal apology
3. Memory placeholders
4. Reasons I love you
5. Promises
6. Future dreams
7. Open-when letters
8. Closing message

## Run locally

Requirements: Node.js 18+

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
npm run preview
```

## Personalise the website

- Edit the apology and promises in `src/App.tsx` so every sentence is true to you.
- Replace the memory placeholders with your photos. Put image files in `public/media/` and update the memory cards in `src/App.tsx` to use those image paths.
- Add a video file to `public/media/` and replace the video placeholder with a `<video controls>` element.
- Add a song file to `public/media/` and connect it to an `<audio>` element. The current music button is intentionally a visual placeholder and does not play audio.
- Update the final WhatsApp link in `src/App.tsx` with your own number if you want the button to open a specific chat. Use international digits only, without `+`, spaces, or dashes.

## Deploy

Push this folder to GitHub, import the repository into Vercel, and use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`

The site is static and does not need a backend.
