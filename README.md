# ThoughtFlows Campus Gallery — React + Vite (frontend only)

A single-page React app (Vite) with **no backend / no server.js**.
Routing is client-side via **HashRouter**, so it deploys as pure static files
and needs **no server rewrite rules** (this is what fixes the Amplify branch 404s).

## Routes
- `/#/`              Landing (branch card stack + intro video)
- `/#/branch-tour?branch=<key>`  Branch photos & videos
- `/#/directions`    Transit directions

## Run locally
```bash
npm install        # installs deps incl. react-router-dom (new)
npm run dev        # http://localhost:3000
```

## Build & deploy
```bash
npm run build      # outputs static site to ./dist
npm run preview    # preview the production build
```
Deploy the **`dist/`** folder to AWS Amplify (or any static host).
On Amplify, set the build command to `npm run build` and the output dir to `dist`.
No redirect/rewrite rules are needed.

## Structure
- `index.html`              Vite entry (Tailwind CDN + merged config + styles + #root)
- `src/main.jsx`            Router
- `src/pages/*.jsx`         Page components
- `src/pages/*.body.html`   Each page's markup (imported as a raw string)
- `src/pages/*.script.js`   Each page's original logic (run on mount)
- `src/useHostedScript.js`  Mounts a page's logic & cleans up on route change
- `public/`                 Static assets: intro.mp4, thoughtflows-logo.png, branches/
- `_legacy/`                Old pre-conversion files (safe to delete)

## Notes
- Tailwind is still loaded via the Play CDN (same as before). For a production
  build you may later switch to compiled Tailwind, but it is not required.
- `_legacy/` holds the original HTML pages and an older unused React scaffold.
