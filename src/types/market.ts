export interface MarketCoin {
  symbol: string;
  name: string;
  color: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  high24h: number;
  low24h: number;
  sparkline: number[];
}

export interface CandleDataLC {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

// 交易所排行
export interface Exchange {
  id: string;
  name: string;
  logo: string;
  color: string;
  aiScore: number;
  volume24h: number;
  markets: number;
  users: string;
  founded: number;
  headquarters: string;
  hasProofOfReserves: boolean;
  securityLevel: "AAA" | "AA" | "A" | "BBB";
  features: string[];
  aiSummary: string;
}

// KOL 排行
export interface KOLRanking {
  kolId: string;
  displayName: string;
  avatar: string;
  tradingStyle: string;
  followers: number;
  accuracy: number;
  aiScore: number;
  weeklyViews: number;
  sentimentTrend: "bullish" | "bearish" | "neutral";
  topCoin: string;
  aiReason: string;
}
