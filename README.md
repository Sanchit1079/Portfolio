# AI Engineer Portfolio

A smooth, dark-futuristic single-page portfolio with a 3D neural-network hero,
built with **Vite + React + react-three-fiber + Tailwind CSS + Framer Motion**.

## Edit your content

All text lives in one file — edit it and everything updates:

```
src/data/portfolio.js
```

Drop your resume PDF at `public/resume.pdf` to enable the **Resume** download buttons.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Deploy (free forever)

- **GitHub Pages**: set `base: '/<repo-name>/'` in `vite.config.js`, then push and
  enable Pages (or use the `gh-pages` workflow).
- **Vercel / Netlify**: import the repo, framework = Vite, build = `npm run build`,
  output = `dist`. Keep `base: '/'`.

## Sections

Home · About · Skills · Experience · Projects · Education · Contact
