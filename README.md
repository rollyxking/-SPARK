# SPARK COIN website (React + Vite)

```
npm install
npm run dev      # local preview
npm run build    # production build -> dist/
```

## Deploy on Vercel
Push to GitHub, import the repo in Vercel. Framework: Vite (auto-detected). Build: `npm run build`, output: `dist`.

## Edit content
- `src/config.js`: contract address, buy link, social links, tokenomics, roadmap, FAQ.
- `public/announcements.json`: announcements (newest first). Edit and push; no code changes needed.
- `public/assets/`: logo and favicon.
