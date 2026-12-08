# Ankit Goel - Portfolio

Personal portfolio of Ankit Goel, a backend engineer (Java, distributed systems, GenAI).

**Live site:** https://ankitgoel589portfolio.netlify.app/

## Tech stack
- React 18 + TypeScript
- Three.js with React Three Fiber and Drei for the 3D background
- GSAP and ScrollTrigger for scroll animations
- Webpack 5 and Babel
- Hosted on Netlify

## What is in here
- **Content-driven:** all text, metrics, experience and projects live in `src/data.ts`.
- **Fast first paint:** the 3D scene (`src/Scene.tsx`) is code-split and loads after the page text renders. It pauses when the tab is hidden.
- **Accessible motion:** animations are disabled for visitors who prefer reduced motion.
- **Crawler-readable fallback:** a plain-text version of the site is generated from `src/data.ts` at build time and placed in the page for crawlers and no-JavaScript visitors.
- **Link previews:** Open Graph and Twitter meta tags with a generated preview image.

## Run locally
```bash
pnpm install        # or: npm install
pnpm dev            # http://localhost:3000
```

## Build
```bash
pnpm build          # outputs to dist/
```
Netlify runs `npm run build` and publishes `dist/` (see `netlify.toml`).

## Project structure
```
src/
  App.tsx          page layout and sections
  Scene.tsx        3D background (lazy-loaded)
  data.ts          all site content
  env.ts           reduced-motion and small-screen flags
  styles.css       styling
  assets/          images (badge, portrait, social preview)
Ankit_Goel_Java_Backend_Engineer_Resume.pdf   resume served by the "View Resume" button
webpack.config.cjs      build config, including the generated text fallback
```

## Updating content
Edit `src/data.ts`, replace `Ankit_Goel_Java_Backend_Engineer_Resume.pdf` to update the resume (keep the filename), then push. Netlify rebuilds automatically.

## License
The source code is released under the MIT License (see `LICENSE`).
The personal content (text in `src/data.ts`, photo, resume, credentials) is not covered by that license. Please do not reuse it.
