# Sercq Visiter (Astro)

```bash
npm install
npm run dev      # fetches images (once), then starts the dev server
npm run build    # fetches images (if missing), then builds to ./dist
```

## Images
All images are served from `public/images/`. `npm run images` downloads them
from the URLs in `scripts/images.json` and skips any file already present.
Once they're in `public/images/` you can delete the script if you like.

## Accueil link
Top-left logo + "Accueil" → `https://www.simplysark.co.uk/fr/` (see `src/components/Header.astro`).


## Images used on the French pages
The expanded French sections include image links hosted on SimplySark
(`https://www.simplysark.co.uk/`) alongside the local image files in `public/`.
The SimplySark-hosted images are referenced directly, so they remain credited to
and served by the original website.
