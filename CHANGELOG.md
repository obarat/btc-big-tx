# Changelog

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
