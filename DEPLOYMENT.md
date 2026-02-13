# Deployment Guide

## Deployment

### Local Development

```bash
npm install
npm start
```

### Production Deployment

#### Heroku

1. Create a Heroku app:
   ```bash
   heroku create your-app-name
   ```

2. Deploy:
   ```bash
   git push heroku main
   ```

3. The `PORT` environment variable is automatically set by Heroku

#### Railway.app

1. Connect your GitHub repository
2. Railway will automatically detect the Node.js app
3. Deploy with one click

#### DigitalOcean App Platform

1. Create a new app from your repository
2. Set build command: `npm install`
3. Set run command: `npm start`
4. Deploy

#### VPS (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone your-repo
cd bitcoin-block-explorer
npm install

# Run with PM2 for production
npm install -g pm2
pm2 start server.js --name bitcoin-explorer
pm2 save
pm2 startup
```

## Environment Variables

- `PORT` - Server port (default: 3000)

## CORS Considerations

The backend uses CORS middleware to allow requests from any origin. In production, you may want to restrict this to your frontend domain.

## Performance Tips

- The app caches block data in memory
- Consider adding service worker for offline support (advanced)
- For production, you might want to add analytics (Google Analytics, Plausible, etc.)

## Custom Domain

All three deployment options (GitHub Pages, Netlify, Vercel) support custom domains for free.
