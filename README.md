# Dragonic Reincarnation — promo site

```
npm install      # first time only
npm run dev      # preview while editing
npm run check    # catches missing images / bad links in the config
npm run build    # production site in dist/ (upload that folder to your host)
```

All text, prices, checkout links, bios and image paths are in `src/config.js`.
Put artwork in `public/art/` and point the config at it, e.g. `cover: 'art/cover.jpg'`.

## Deploying
Hosted on GitHub Pages: every push to `main` rebuilds and publishes the site (`.github/workflows/deploy.yml`).

To host elsewhere: build command `npm run build`, output `dist`, Node 22.
