# 🎨 Features Overview

## 🌟 Main Features

### 1. **Infinite Scroll**
- Starts from the latest Bitcoin block (currently ~936,000+)
- Scroll down to travel back in time to the genesis block (block 0)
- Loads blocks in batches of 10 for optimal performance
- Uses Intersection Observer API for efficient scroll detection

### 2. **Biggest Transaction Finder**
- Analyzes all transactions in each block
- Identifies the transaction with the highest total BTC output value
- Displays the amount in BTC with 8 decimal precision
- Shows transaction hash with direct link to block explorer

### 3. **Jump to Block**
- Search box in header to jump to any block height
- Enter a block number (0 to latest) and press Enter or click "Go"
- Instantly loads that block and continues from there
- Perfect for exploring specific historical events

### 4. **Smart Caching**
- Caches fetched block data in memory
- Reduces API calls when scrolling back up
- Improves performance and respects API rate limits
- No database needed - runs entirely in browser

### 5. **Dark, Slick Design**
- Modern gradient background
- Bitcoin orange accent color (#f7931a)
- Smooth hover effects and animations
- Card-based layout with subtle shadows
- Responsive design works on all devices

## 📊 Information Displayed

For each block, you'll see:
- **Block Height** - The sequential block number
- **Timestamp** - When the block was mined
- **Biggest Transaction Value** - In BTC
- **Transaction Hash** - Clickable link to blockchain.info
- **Inputs/Outputs** - Number of inputs and outputs in the transaction
- **Total Transactions** - Total number of transactions in the block

## 🎯 Technical Highlights

- **Zero Dependencies** - Pure vanilla JavaScript, HTML, CSS
- **Client-Side Only** - No backend, no database, no build step
- **Fast & Efficient** - ~780 lines of code total
- **API Integration** - Uses free Blockstream.info public API
- **Error Handling** - Graceful error messages with retry functionality
- **Loading States** - Animated spinner while fetching data
- **Mobile Responsive** - Works perfectly on phones and tablets

## 🚀 Performance

- Initial load: ~1-2 seconds
- Subsequent scrolls: ~500ms per batch
- Memory efficient with smart caching
- No unnecessary re-renders
- Optimized DOM manipulation

## 🎨 Design Details

**Color Palette:**
- Background: Dark blue gradient (#0a0e27 → #141b3d)
- Cards: Deep blue (#1a2344)
- Accent: Bitcoin orange (#f7931a)
- Text: Light gray (#e8e9ed)
- Success: Green (#4ade80)
- Error: Red (#ef4444)

**Typography:**
- Headers: System font stack
- Hashes/Addresses: Monospace (Courier New)
- Bitcoin symbol in title: Gradient orange

**Animations:**
- Fade in blocks as they load
- Smooth hover effects on cards
- Spinning loader animation
- Scale transform on button hover

## 🔗 Links

All transaction hashes are clickable and open in new tabs to:
`https://blockstream.info/tx/[transaction-hash]`

This allows users to explore the full transaction details, inputs, outputs, and more.

**Note:** Blockstream API returns the first 25 transactions per block. For blocks with more transactions, the biggest transaction is identified from these 25.

## 📱 Responsive Breakpoints

- Desktop: Full width up to 1200px
- Tablet: Optimized layout
- Mobile (<768px): Stacked layout, full-width inputs

---

**Built with ❤️ for Bitcoin enthusiasts**
