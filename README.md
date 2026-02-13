# Bitcoin Block Explorer

A sleek, dark-themed website that displays the biggest transaction (by BTC value) from every Bitcoin block, starting from the most recent and scrolling back to the genesis block.

## Features

- 🌑 **Dark Theme** - Modern, slick design with smooth animations
- 🔄 **Infinite Scroll** - Seamlessly browse from the latest block back to genesis
- ⚡ **Fast Performance** - Client-side only, with intelligent caching
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
- 🔗 **Block Explorer Links** - Click any transaction to view full details

## Quick Start

### View Live Demo
A local server is currently running at: **http://localhost:8000**

### Option 1: Open Directly
Simply open `index.html` in your browser. The app runs entirely client-side.

### Option 2: Local Server
For best results, run a local server:

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Technology

- **Frontend**: Vanilla JavaScript (no frameworks)
- **Styling**: Pure CSS with CSS Variables
- **API**: Blockchain.info public API
- **Features**: Intersection Observer for infinite scroll, in-memory caching

## Data Source

This app uses the free Blockstream.info API to fetch Bitcoin block data. The "biggest transaction" is determined by the total BTC value of all outputs in the transaction.

**Note:** Blockstream API returns up to 25 transactions per block by default, so the "biggest transaction" is identified from the first 25 transactions in each block.

## Performance

- Blocks are loaded in batches of 10
- Data is cached in memory to reduce API calls
- Intersection Observer API for efficient scroll detection
- Smooth animations with CSS transitions

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid
- Intersection Observer API
- Fetch API

---

Built with ❤️ for Bitcoin enthusiasts
