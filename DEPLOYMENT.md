# Deployment Guide

## GitHub Pages

1. Create a new repository on GitHub
2. Push this code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bitcoin Block Explorer"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to Settings → Pages
4. Set source to "main" branch, root folder
5. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

## Netlify

1. Sign up at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Drag and drop these files:
   - index.html
   - styles.css
   - app.js
   - favicon.svg
   - README.md
4. Your site will be live instantly with a custom URL

## Vercel

1. Sign up at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel`
3. Run in this directory:
   ```bash
   vercel
   ```
4. Follow the prompts
5. Your site will be deployed and live

## Local Development

Just run any local server:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (if you have npx)
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## CORS Considerations

The app uses the Blockstream.info API which allows CORS. The API is free and has generous rate limits, making it perfect for this use case.

## Performance Tips

- The app caches block data in memory
- Consider adding service worker for offline support (advanced)
- For production, you might want to add analytics (Google Analytics, Plausible, etc.)

## Custom Domain

All three deployment options (GitHub Pages, Netlify, Vercel) support custom domains for free.
