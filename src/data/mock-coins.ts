export interface CoinInfo {
  symbol: string;
  name: string;
  color: string;
  price: number;
  change24h: number;
}

export const coins: CoinInfo[] = [
  { symbol: "BTC", name: "Bitcoin", color: "#F7931A", price: 67234.50, change24h: 2.34 },
  { symbol: "ETH", name: "Ethereum", color: "#627EEA", price: 3456.78, change24h: -1.23 },
  { symbol: "SOL", name: "Solana", color: "#9945FF", price: 178.90, change24h: 5.67 },
  { symbol: "BNB", name: "BNB", color: "#F3BA2F", price: 598.45, change24h: 0.89 },
  { symbol: "XRP", name: "XRP", color: "#00AAE4", price: 0.62, change24h: -0.45 },
  { symbol: "ADA", name: "Cardano", color: "#0033AD", price: 0.48, change24h: 3.21 },
  { symbol: "DOGE", name: "Dogecoin", color: "#C2A633", price: 0.165, change24h: 8.90 },
  { symbol: "AVAX", name: "Avalanche", color: "#E84142", price: 38.90, change24h: -2.10 },
  { symbol: "DOT", name: "Polkadot", color: "#E6007A", price: 7.45, change24h: 1.56 },
  { symbol: "LINK", name: "Chainlink", color: "#2A5ADA", price: 14.89, change24h: 4.32 },
  { symbol: "MATIC", name: "Polygon", color: "#8247E5", price: 0.72, change24h: -0.78 },
  { symbol: "UNI", name: "Uniswap", color: "#FF007A", price: 9.87, change24h: 2.10 },
  { symbol: "ATOM", name: "Cosmos", color: "#2E3148", price: 9.12, change24h: 1.34 },
  { symbol: "ARB", name: "Arbitrum", color: "#28A0F0", price: 1.12, change24h: -1.56 },
  { symbol: "OP", name: "Optimism", color: "#FF0420", price: 2.67, change24h: 3.45 },
  { symbol: "SUI", name: "Sui", color: "#6FBCF0", price: 1.34, change24h: 7.89 },
];

export const coinMap = Object.fromEntries(coins.map((c) => [c.symbol, c]));
