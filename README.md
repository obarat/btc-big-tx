# Bitcoin Block Explorer

A sleek, pitch-black themed website that displays the biggest transaction (by BTC value) from every Bitcoin block, starting from the most recent and scrolling back to the genesis block.

## Features

- 🌑 **Pitch Black Theme** - Neon green/pink accents with glowing effects
- 🔄 **Infinite Scroll** - Seamlessly browse from the latest block back to genesis
- ⚡ **Backend Caching** - Shared cache prevents rate limiting for all users
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
- 🔗 **Block Explorer Links** - Click any transaction to view full details

## Quick Start

### Installation

```bash
npm install
```

### Run the Server

```bash
npm start
```

Then visit `http://localhost:3000` in your browser.

The server includes:
- **In-memory caching** - 10 minute cache duration
- **Rate limiting** - 500ms delay between API calls
- **Shared cache** - All users benefit from cached data
- **No 429 errors** - Backend handles rate limiting

## Technology

- **Frontend**: Vanilla JavaScript (no frameworks)
- **Backend**: Node.js + Express
- **Styling**: Pure CSS with neon glow effects
- **API**: Mempool.space public API
- **Features**: Server-side caching, rate limiting

## API Endpoints

The backend provides these endpoints:

- `GET /api/latest-height` - Get latest block height
- `GET /api/block/:height` - Get block data with biggest transaction
- `POST /api/blocks/batch` - Batch request for multiple blocks
- `GET /api/cache-stats` - View cache statistics

## Data Source

This app uses the free Mempool.space API to fetch Bitcoin block data. The backend caches responses for 10 minutes and rate-limits requests to prevent 429 errors.

**Note:** Mempool.space API returns up to 25 transactions per block by default, so the "biggest transaction" is identified from the first 25 transactions in each block.

## Performance

- Initial load: ~1-2 seconds
- Subsequent scrolls: Near-instant (if cached)
- Memory efficient with smart caching
- Rate limited to 500ms between API calls
- Shared cache benefits all users

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid & Variables
- Fetch API
- Intersection Observer API

---

Built with ❤️ for Bitcoin enthusiasts
