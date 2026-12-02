# ATELIER NOIR — Luxury Fashion Campaign Website
Frontend-only React + Vite campaign site. Bag persists in localStorage; checkout, newsletter and social links are demo/placeholder only.

## Add the photographs (required)
1. Get a free API key at https://www.pexels.com/api/
2. PowerShell: `$env:PEXELS_API_KEY="YOUR_KEY"; npm run images`
This downloads nine photos into `public/images/` and writes `CREDITS.txt`. Review them, and replace any you dislike with your own JPG of the same filename. Commit the images so GitHub Pages serves them.

## Run
npm install · npm run dev · npm run build · npm run preview

## Deploy (GitHub Pages via Actions)
1. Set `REPO` in `vite.config.js` to your repository name.
2. Push to `main`. 3. Settings → Pages → Source: GitHub Actions. 4. Watch the Actions tab.
URL: https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/

## Image credits
(add photographer + source link per image)

## Limitations
No backend: no real checkout, orders or subscriptions.
