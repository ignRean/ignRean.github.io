# ignrean.github.io

My portfolio: [ignrean.github.io](https://ignrean.github.io)

The site is one big sheet of dotted paper, like a drafting table. You start in the middle, and hand-drawn arrows slide the view to each section: About me, Projects, Experience & Accolades, Skills and Contact. Headings write themselves stroke by stroke like a marker, photos sit in polaroids, and the resume is a printed page tucked behind my photo.

## How it's built

- [Next.js](https://nextjs.org) 16 (App Router), exported as a static site
- [Tailwind CSS](https://tailwindcss.com) 4 and plain CSS for the paper, arrows and polaroids
- [Motion](https://motion.dev) for the polaroids, the resume page and fade-ins
- Fonts: [Sharpie](https://www.fontshare.com/fonts/sharpie) for headings and [Comico](https://www.fontshare.com/fonts/comico) for everything else, from Fontshare

The handwriting effect (`lib/writer.ts`) works with any text: each word is drawn to a canvas, thinned to a 1px skeleton, traced into pen strokes, and then revealed by "drawing" those strokes with a fat marker tip used as a mask.

```
app/            layout (fonts, metadata) and the page
components/
  board/        the paper, camera, navigation and sheet state
  ink/          handwriting, word-by-word ink, hand-drawn arrows
  paper/        polaroids, the tucked resume, sketches
  sheets/       the six sections
content/site.ts everything the site says
lib/            sheet layout and the handwriting engine
public/         photos, project screenshots, resume PDF, icons
```

To change any text, edit `content/site.ts`.

## Running it locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
```

Arrow keys, Escape and swipes move around the board. Each section also has its own link, for example `/#projects`.

## Link preview

The card shown when the link is shared (`public/images/og-card.jpg`) is drawn in `design/og-card.html`. To regenerate it, render that page at 1200×630, for example with headless Edge:

```bash
msedge --headless=new --window-size=1200,630 --virtual-time-budget=8000 --screenshot=og-card.png design/og-card.html
```

then save it as `public/images/og-card.jpg`.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages. In the repository settings, Pages needs its source set to "GitHub Actions".
