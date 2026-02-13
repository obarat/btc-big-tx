const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory cache
const cache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Rate limiting for API calls
let lastApiCall = 0;
const API_DELAY = 500; // 500ms between API calls (Mempool.space is more generous)

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Helper function to delay API calls
const delayApiCall = async () => {
    const now = Date.now();
    const timeSinceLastCall = now - lastApiCall;
    if (timeSinceLastCall < API_DELAY) {
        await new Promise(resolve => setTimeout(resolve, API_DELAY - timeSinceLastCall));
    }
    lastApiCall = Date.now();
};

// Cache helper
const getCached = (key) => {
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
    }
    return null;
};

const setCache = (key, data) => {
    cache.set(key, {
        data,
        timestamp: Date.now()
    });
};

// API Routes

// Get latest block height
app.get('/api/latest-height', async (req, res) => {
    try {
        const cacheKey = 'latest-height';
        const cached = getCached(cacheKey);
        
        if (cached) {
            console.log('Cache hit: latest-height');
            return res.json({ height: cached, cached: true });
        }
        
        await delayApiCall();
        console.log('Fetching latest block height from Mempool.space...');
        const response = await fetch('https://mempool.space/api/blocks/tip/height');
        const height = parseInt(await response.text());
        
        setCache(cacheKey, height);
        res.json({ height, cached: false });
    } catch (error) {
        console.error('Error fetching latest height:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get block data
app.get('/api/block/:height', async (req, res) => {
    try {
        const height = parseInt(req.params.height);
        const cacheKey = `block-${height}`;
        const cached = getCached(cacheKey);
        
        if (cached) {
            console.log(`Cache hit: block ${height}`);
            return res.json({ ...cached, cached: true });
        }
        
        console.log(`Fetching block ${height} from Mempool.space...`);
        
        // Step 1: Get block hash
        await delayApiCall();
        const hashResponse = await fetch(`https://mempool.space/api/block-height/${height}`);
        const blockHash = await hashResponse.text();
        
        // Step 2: Get block details
        await delayApiCall();
        const blockResponse = await fetch(`https://mempool.space/api/block/${blockHash}`);
        const block = await blockResponse.json();
        
        // Step 3: Get transactions
        await delayApiCall();
        const txsResponse = await fetch(`https://mempool.space/api/block/${blockHash}/txs`);
        const transactions = await txsResponse.json();
        
        // Find biggest transaction
        let maxValue = 0;
        let biggestTx = null;
        
        for (const tx of transactions) {
            const totalOutput = tx.vout.reduce((sum, output) => sum + output.value, 0);
            if (totalOutput > maxValue) {
                maxValue = totalOutput;
                biggestTx = {
                    hash: tx.txid,
                    value: totalOutput,
                    inputs: tx.vin.length,
                    outputs: tx.vout.length
                };
            }
        }
        
        const blockData = {
            height: block.height,
            hash: block.id,
            time: block.timestamp,
            txCount: block.tx_count,
            biggestTx
        };
        
        setCache(cacheKey, blockData);
        res.json({ ...blockData, cached: false });
    } catch (error) {
        console.error(`Error fetching block ${req.params.height}:`, error.message);
        res.status(500).json({ error: error.message });
    }
});

// Batch endpoint for multiple blocks
app.post('/api/blocks/batch', async (req, res) => {
    try {
        const { heights } = req.body;
        
        if (!Array.isArray(heights) || heights.length === 0) {
            return res.status(400).json({ error: 'Invalid heights array' });
        }
        
        const results = [];
        
        for (const height of heights) {
            const cacheKey = `block-${height}`;
            const cached = getCached(cacheKey);
            
            if (cached) {
                console.log(`Cache hit: block ${height}`);
                results.push({ ...cached, cached: true });
            } else {
                // Return null for uncached blocks to avoid rate limiting
                // Client will need to request individually
                results.push(null);
            }
        }
        
        res.json({ blocks: results });
    } catch (error) {
        console.error('Error in batch request:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Cache stats endpoint
app.get('/api/cache-stats', (req, res) => {
    res.json({
        cacheSize: cache.size,
        cacheDuration: CACHE_DURATION / 1000 / 60 + ' minutes'
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║          Bitcoin Block Explorer - Server Running              ║
╚════════════════════════════════════════════════════════════════╝

Server: http://localhost:${PORT}
Cache: In-memory (10 minute duration)
API Delay: ${API_DELAY}ms between calls

Features:
✓ Shared cache across all users
✓ Rate limiting to prevent 429 errors
✓ Batch endpoint for efficiency
✓ Cache stats at /api/cache-stats
    `);
});
