// Bitcoin Block Explorer App
// Fetches and displays the biggest transaction from every Bitcoin block
// Using Blockstream.info API

class BlockExplorer {
    constructor() {
        this.blocksContainer = document.getElementById('blocks-container');
        this.loadingElement = document.getElementById('loading');
        this.errorElement = document.getElementById('error');
        this.cache = new Map();
        this.currentBlockHeight = null;
        this.isLoading = false;
        this.batchSize = 10;
        this.observer = null;
        
        this.init();
        this.setupSearch();
    }
    
    async init() {
        try {
            // Get latest block height
            const latestBlock = await this.getLatestBlockHeight();
            this.currentBlockHeight = latestBlock;
            
            // Load initial blocks
            await this.loadBlocks();
            
            // Setup infinite scroll
            this.setupInfiniteScroll();
        } catch (error) {
            this.showError('Failed to initialize app: ' + error.message);
        }
    }
    
    async getLatestBlockHeight() {
        const response = await fetch('https://blockstream.info/api/blocks/tip/height');
        const height = await response.text();
        return parseInt(height);
    }
    
    async getBlockData(height) {
        // Check cache first
        if (this.cache.has(height)) {
            return this.cache.get(height);
        }
        
        try {
            // Step 1: Get block hash from height
            const hashResponse = await fetch(`https://blockstream.info/api/block-height/${height}`);
            const blockHash = await hashResponse.text();
            
            // Step 2: Get block details
            const blockResponse = await fetch(`https://blockstream.info/api/block/${blockHash}`);
            const block = await blockResponse.json();
            
            // Step 3: Get transactions (first 25 - Blockstream API limitation)
            const txsResponse = await fetch(`https://blockstream.info/api/block/${blockHash}/txs`);
            const transactions = await txsResponse.json();
            
            // Find biggest transaction
            const biggestTx = this.findBiggestTransaction(transactions);
            
            const blockData = {
                height: block.height,
                hash: block.id,
                time: block.timestamp,
                txCount: block.tx_count,
                biggestTx: biggestTx
            };
            
            // Cache the result
            this.cache.set(height, blockData);
            
            return blockData;
        } catch (error) {
            console.error(`Error fetching block ${height}:`, error);
            throw error;
        }
    }
    
    findBiggestTransaction(transactions) {
        let biggest = null;
        let maxValue = 0;
        
        for (const tx of transactions) {
            // Calculate total output value
            const totalOutput = tx.vout.reduce((sum, output) => sum + output.value, 0);
            
            if (totalOutput > maxValue) {
                maxValue = totalOutput;
                biggest = {
                    hash: tx.txid,
                    value: totalOutput,
                    inputs: tx.vin.length,
                    outputs: tx.vout.length
                };
            }
        }
        
        return biggest;
    }
    
    async loadBlocks() {
        if (this.isLoading || this.currentBlockHeight < 0) return;
        
        this.isLoading = true;
        this.showLoading();
        
        try {
            const promises = [];
            const startHeight = this.currentBlockHeight;
            const endHeight = Math.max(0, this.currentBlockHeight - this.batchSize + 1);
            
            for (let height = startHeight; height >= endHeight; height--) {
                promises.push(this.getBlockData(height));
            }
            
            const blocks = await Promise.all(promises);
            
            // Render blocks
            blocks.forEach(block => this.renderBlock(block));
            
            // Update current height
            this.currentBlockHeight = endHeight - 1;
            
        } catch (error) {
            this.showError('Failed to load blocks: ' + error.message);
        } finally {
            this.isLoading = false;
            this.hideLoading();
        }
    }
    
    renderBlock(block) {
        const card = document.createElement('div');
        card.className = 'block-card';
        
        const date = new Date(block.time * 1000).toLocaleString();
        const btcValue = (block.biggestTx.value / 100000000).toFixed(8);
        
        card.innerHTML = `
            <div class="block-header">
                <div class="block-height">Block #${block.height.toLocaleString()}</div>
                <div class="block-time">${date}</div>
            </div>
            <div class="transaction-info">
                <div class="tx-row">
                    <span class="tx-label">Biggest Transaction</span>
                    <span class="tx-amount">${btcValue} BTC</span>
                </div>
                <div class="tx-row">
                    <span class="tx-label">Transaction Hash</span>
                    <a href="https://blockstream.info/tx/${block.biggestTx.hash}" 
                       target="_blank" 
                       class="tx-hash">${block.biggestTx.hash}</a>
                </div>
                <div class="tx-row">
                    <span class="tx-label">Inputs / Outputs</span>
                    <span class="tx-value">${block.biggestTx.inputs} / ${block.biggestTx.outputs}</span>
                </div>
                <div class="tx-row">
                    <span class="tx-label">Total Transactions</span>
                    <span class="tx-value">${block.txCount.toLocaleString()}</span>
                </div>
            </div>
        `;
        
        this.blocksContainer.appendChild(card);
    }
    
    setupInfiniteScroll() {
        // Create a sentinel element at the bottom
        const sentinel = document.createElement('div');
        sentinel.id = 'sentinel';
        sentinel.style.height = '1px';
        this.loadingElement.parentNode.insertBefore(sentinel, this.loadingElement);
        
        // Use Intersection Observer for efficient scroll detection
        this.observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !this.isLoading) {
                    this.loadBlocks();
                }
            },
            { threshold: 0.1 }
        );
        
        this.observer.observe(sentinel);
    }
    
    showLoading() {
        this.loadingElement.classList.remove('hidden');
    }
    
    hideLoading() {
        this.loadingElement.classList.add('hidden');
    }
    
    showError(message) {
        this.errorElement.querySelector('p').textContent = message;
        this.errorElement.classList.remove('hidden');
        this.hideLoading();
    }
    
    setupSearch() {
        const searchInput = document.getElementById('block-search');
        const jumpBtn = document.getElementById('jump-btn');
        
        const jumpToBlock = async () => {
            const height = parseInt(searchInput.value);
            
            if (isNaN(height) || height < 0) {
                alert('Please enter a valid block height (0 or greater)');
                return;
            }
            
            // Clear existing blocks
            this.blocksContainer.innerHTML = '';
            this.cache.clear();
            
            // Set new starting point
            this.currentBlockHeight = height;
            
            // Load blocks from this height
            await this.loadBlocks();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Clear input
            searchInput.value = '';
        };
        
        jumpBtn.addEventListener('click', jumpToBlock);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') jumpToBlock();
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BlockExplorer();
});
