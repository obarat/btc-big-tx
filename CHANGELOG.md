# Changelog

## v1.2.0 - Backend with Caching (2026-02-13)

### Added
- **Node.js/Express backend server**
  - In-memory caching (10 minute duration)
  - Rate limiting (500ms delay between API calls)
  - Shared cache across all users
  - Prevents 429 errors

### Changed
- **Switched from Blockstream.info to Mempool.space API**
  - Blockstream was rate limiting too aggressively
  - Mempool.space has more generous limits
  - Same data structure, seamless migration

- **Frontend now uses backend API instead of direct calls**
  - All API calls go through `/api/*` endpoints
  - Backend handles caching and rate limiting
  - Faster for subsequent users (cache hits)

### Technical Changes

#### New Backend Files
- `server.js` - Express server with caching
- `package.json` - Node.js dependencies
- `.gitignore` - Git ignore file

#### API Endpoints
- `GET /api/latest-height` - Latest block height
- `GET /api/block/:height` - Block data with biggest tx
- `POST /api/blocks/batch` - Batch requests (cached only)
- `GET /api/cache-stats` - Cache statistics

#### Architecture
```
Before:  Browser → Blockstream API (rate limited ❌)
After:   Browser → Express Server (cached) → Mempool.space API ✅
```

### Benefits
✅ No more 429 errors  
✅ Faster for all users (shared cache)  
✅ Better rate limit handling  
✅ Scalable architecture  
✅ Can add more features easily  

---

## v1.1.0 - Blockstream API Migration (2026-02-13)

### Changed
- **Switched from Blockchain.info to Blockstream.info API**
  - More reliable and faster API
  - Better maintained and open-source friendly
  - No authentication required
  - Cleaner API design

### Technical Changes

#### API Endpoints
```diff
- https://blockchain.info/latestblock
+ https://blockstream.info/api/blocks/tip/height

- https://blockchain.info/block-height/{height}?format=json
+ https://blockstream.info/api/block-height/{height} (returns hash)
+ https://blockstream.info/api/block/{hash} (returns block data)
+ https://blockstream.info/api/block/{hash}/txs (returns transactions)
```

#### Data Structure Changes
```diff
- tx.out[] → tx.vout[]
- tx.hash → tx.txid
- tx.inputs[] → tx.vin[]
- block.n_tx → block.tx_count
```

#### Implementation
- Added 3-step fetch process (height → hash → block → transactions)
- Updated transaction value calculation for new vout structure
- Updated all transaction links to point to blockstream.info
- Added note about 25 transaction limit per block

### Documentation Updates
- README.md: Updated API reference
- FEATURES.md: Updated API mentions and transaction limit note
- DEPLOYMENT.md: Updated CORS information
- test.html: Updated all test cases

### Benefits
✅ Faster response times  
✅ No rate limits for reasonable use  
✅ Better developer community support  
✅ Trusted by core Bitcoin developers  
✅ Open-source and transparent  

---

## v1.0.0 - Initial Release (2026-02-13)

### Features
- Bitcoin block explorer with infinite scroll
- Dark, modern UI design
- Displays biggest transaction from each block
- Jump to specific block height
- In-memory caching
- Responsive mobile design
- Error handling and loading states

### Technologies
- Vanilla JavaScript (ES6+)
- Pure CSS with variables
- Blockchain.info API (deprecated in v1.1.0)
- Intersection Observer for infinite scroll
