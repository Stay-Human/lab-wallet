// js/data.js

// Баланс кошелька
const walletData = {
  totalUSD: 3847.92,
  change24h: 2.34,
  address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0a9a8'
};

// Активные сети
const networks = [
  { id: 'ethereum', name: 'Ethereum', icon: '⟠', color: '#627EEA', active: true },
  { id: 'bsc', name: 'BSC', icon: '●', color: '#F3BA2F', active: false },
  { id: 'polygon', name: 'Polygon', icon: '◆', color: '#8247E5', active: false },
  { id: 'arbitrum', name: 'Arbitrum', icon: '◢', color: '#28A0F0', active: false },
  { id: 'optimism', name: 'Optimism', icon: '○', color: '#FF0420', active: false }
];

// Токены в кошельке
const tokens = [
  {
    id: 1,
    symbol: 'ETH',
    name: 'Ethereum',
    balance: 1.2456,
    priceUSD: 1823.45,
    change24h: 2.34,
    icon: '⟠',
    color: '#627EEA'
  },
  {
    id: 2,
    symbol: 'USDC',
    name: 'USD Coin',
    balance: 1500.00,
    priceUSD: 1.00,
    change24h: 0.01,
    icon: '$',
    color: '#2775CA'
  },
  {
    id: 3,
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    balance: 0.0456,
    priceUSD: 34567.89,
    change24h: 1.87,
    icon: '₿',
    color: '#F7931A'
  },
  {
    id: 4,
    symbol: 'LINK',
    name: 'Chainlink',
    balance: 125.50,
    priceUSD: 7.42,
    change24h: -0.89,
    icon: '🔗',
    color: '#335DD2'
  },
  {
    id: 5,
    symbol: 'UNI',
    name: 'Uniswap',
    balance: 45.20,
    priceUSD: 5.67,
    change24h: 3.12,
    icon: '🦄',
    color: '#FF007A'
  }
];

// История транзакций
const transactions = [
  {
    id: '0x1a2b3c',
    type: 'swap',
    fromToken: 'ETH',
    toToken: 'USDC',
    fromAmount: 0.5,
    toAmount: 911.73,
    status: 'success',
    timestamp: '2025-11-02 14:30',
    network: 'Ethereum',
    gasFee: 0.0023
  },
  {
    id: '0x4d5e6f',
    type: 'send',
    token: 'USDC',
    amount: 500,
    to: '0x8b1e...3c2d',
    status: 'success',
    timestamp: '2025-11-02 10:15',
    network: 'Ethereum',
    gasFee: 0.0018
  },
  {
    id: '0x7g8h9i',
    type: 'receive',
    token: 'ETH',
    amount: 0.75,
    from: '0xA1b2...7m3n',
    status: 'success',
    timestamp: '2025-11-01 18:45',
    network: 'Ethereum',
    gasFee: 0
  },
  {
    id: '0xj1k2l3',
    type: 'approve',
    token: 'LINK',
    spender: 'Uniswap Router',
    status: 'success',
    timestamp: '2025-11-01 12:22',
    network: 'Ethereum',
    gasFee: 0.0012
  },
  {
    id: '0xm4n5o6',
    type: 'send',
    token: 'UNI',
    amount: 10,
    to: '0x3c4d...9k2m',
    status: 'pending',
    timestamp: '2025-11-02 16:10',
    network: 'Ethereum',
    gasFee: 0.0015
  }
];

// NFT коллекция (упрощенно)
const nfts = [
  {
    id: 1,
    name: 'Lab Monkey #1234',
    collection: 'Lab Monkeys',
    image: '🐵',
    network: 'Ethereum'
  },
  {
    id: 2,
    name: 'Crypto Punk #5678',
    collection: 'CryptoPunks',
    image: '👾',
    network: 'Ethereum'
  },
  {
    id: 3,
    name: 'Lab Cat #9012',
    collection: 'Lab Cats',
    image: '🐱',
    network: 'Polygon'
  }
];
