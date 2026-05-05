import type { MarketCoin, CandleDataLC, Exchange, KOLRanking } from "@/types/market";

// ─── 迷你走势线生成 ───

function generateSparkline(basePrice: number, change24h: number): number[] {
  const points: number[] = [];
  const count = 24;
  const endPrice = basePrice;
  const startPrice = basePrice / (1 + change24h / 100);

  for (let i = 0; i < count; i++) {
    const progress = i / (count - 1);
    const trend = startPrice + (endPrice - startPrice) * progress;
    const noise = trend * (Math.random() - 0.5) * 0.008;
    points.push(trend + noise);
  }
  return points;
}

// ─── 币种行情数据 ───

export const mockMarketCoins: MarketCoin[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    color: "#F7931A",
    price: 67234.5,
    change24h: 2.34,
    volume24h: 28_500_000_000,
    marketCap: 1_320_000_000_000,
    high24h: 68100,
    low24h: 65800,
    sparkline: generateSparkline(67234.5, 2.34),
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    color: "#627EEA",
    price: 3456.78,
    change24h: -1.23,
    volume24h: 15_200_000_000,
    marketCap: 415_000_000_000,
    high24h: 3520,
    low24h: 3390,
    sparkline: generateSparkline(3456.78, -1.23),
  },
  {
    symbol: "SOL",
    name: "Solana",
    color: "#9945FF",
    price: 178.9,
    change24h: 5.67,
    volume24h: 4_800_000_000,
    marketCap: 78_000_000_000,
    high24h: 182.5,
    low24h: 168.3,
    sparkline: generateSparkline(178.9, 5.67),
  },
  {
    symbol: "BNB",
    name: "BNB",
    color: "#F3BA2F",
    price: 598.45,
    change24h: 0.89,
    volume24h: 1_900_000_000,
    marketCap: 92_000_000_000,
    high24h: 605,
    low24h: 590,
    sparkline: generateSparkline(598.45, 0.89),
  },
  {
    symbol: "XRP",
    name: "XRP",
    color: "#00AAE4",
    price: 0.62,
    change24h: -0.45,
    volume24h: 2_100_000_000,
    marketCap: 34_000_000_000,
    high24h: 0.635,
    low24h: 0.61,
    sparkline: generateSparkline(0.62, -0.45),
  },
  {
    symbol: "ADA",
    name: "Cardano",
    color: "#0033AD",
    price: 0.48,
    change24h: 3.21,
    volume24h: 680_000_000,
    marketCap: 17_000_000_000,
    high24h: 0.49,
    low24h: 0.462,
    sparkline: generateSparkline(0.48, 3.21),
  },
  {
    symbol: "DOGE",
    name: "Dogecoin",
    color: "#C2A633",
    price: 0.165,
    change24h: 8.9,
    volume24h: 3_200_000_000,
    marketCap: 23_500_000_000,
    high24h: 0.172,
    low24h: 0.15,
    sparkline: generateSparkline(0.165, 8.9),
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    color: "#E84142",
    price: 38.9,
    change24h: -2.1,
    volume24h: 520_000_000,
    marketCap: 14_500_000_000,
    high24h: 40.2,
    low24h: 38.1,
    sparkline: generateSparkline(38.9, -2.1),
  },
  {
    symbol: "DOT",
    name: "Polkadot",
    color: "#E6007A",
    price: 7.45,
    change24h: 1.56,
    volume24h: 340_000_000,
    marketCap: 10_200_000_000,
    high24h: 7.6,
    low24h: 7.28,
    sparkline: generateSparkline(7.45, 1.56),
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    color: "#2A5ADA",
    price: 14.89,
    change24h: 4.32,
    volume24h: 890_000_000,
    marketCap: 8_700_000_000,
    high24h: 15.2,
    low24h: 14.2,
    sparkline: generateSparkline(14.89, 4.32),
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    color: "#8247E5",
    price: 0.72,
    change24h: -0.78,
    volume24h: 420_000_000,
    marketCap: 7_100_000_000,
    high24h: 0.735,
    low24h: 0.71,
    sparkline: generateSparkline(0.72, -0.78),
  },
  {
    symbol: "UNI",
    name: "Uniswap",
    color: "#FF007A",
    price: 9.87,
    change24h: 2.1,
    volume24h: 310_000_000,
    marketCap: 5_900_000_000,
    high24h: 10.1,
    low24h: 9.6,
    sparkline: generateSparkline(9.87, 2.1),
  },
  {
    symbol: "ATOM",
    name: "Cosmos",
    color: "#2E3148",
    price: 9.12,
    change24h: 1.34,
    volume24h: 280_000_000,
    marketCap: 3_500_000_000,
    high24h: 9.3,
    low24h: 8.95,
    sparkline: generateSparkline(9.12, 1.34),
  },
  {
    symbol: "ARB",
    name: "Arbitrum",
    color: "#28A0F0",
    price: 1.12,
    change24h: -1.56,
    volume24h: 450_000_000,
    marketCap: 3_200_000_000,
    high24h: 1.15,
    low24h: 1.09,
    sparkline: generateSparkline(1.12, -1.56),
  },
  {
    symbol: "OP",
    name: "Optimism",
    color: "#FF0420",
    price: 2.67,
    change24h: 3.45,
    volume24h: 380_000_000,
    marketCap: 2_800_000_000,
    high24h: 2.75,
    low24h: 2.55,
    sparkline: generateSparkline(2.67, 3.45),
  },
  {
    symbol: "SUI",
    name: "Sui",
    color: "#6FBCF0",
    price: 1.34,
    change24h: 7.89,
    volume24h: 920_000_000,
    marketCap: 2_600_000_000,
    high24h: 1.38,
    low24h: 1.23,
    sparkline: generateSparkline(1.34, 7.89),
  },
];

// ─── K线数据生成（lightweight-charts 格式）───

const TIMEFRAME_SECONDS: Record<string, number> = {
  "1H": 3600,
  "4H": 4 * 3600,
  "1D": 86400,
  "1W": 7 * 86400,
};

export function generateCandlesLC(
  basePrice: number,
  count: number = 100,
  timeframe: string = "1D"
): CandleDataLC[] {
  const interval = TIMEFRAME_SECONDS[timeframe] || 86400;
  const now = Math.floor(Date.now() / 1000);
  const startTime = now - count * interval;

  const candles: CandleDataLC[] = [];
  let currentPrice = basePrice * (0.9 + Math.random() * 0.1);
  const volatility = basePrice * 0.008;

  for (let i = 0; i < count; i++) {
    const time = startTime + i * interval;
    const drift =
      Math.sin(i * 0.15) * volatility * 0.5 +
      Math.cos(i * 0.08) * volatility * 0.3;
    const open = currentPrice;
    const change = drift + (Math.random() - 0.48) * volatility;
    const close = open + change;
    const wickUp = Math.random() * volatility * 0.6;
    const wickDown = Math.random() * volatility * 0.6;
    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;

    const baseVolume = basePrice * 1000;
    const volume =
      baseVolume * (0.5 + Math.random()) * (1 + Math.abs(change / volatility));

    candles.push({
      time,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Number(volume.toFixed(0)),
    });

    currentPrice = close;
  }

  return candles;
}

// ─── AI 行情解读 ───

export interface AIMarketAnalysis {
  trend: "bullish" | "bearish" | "neutral";
  trendLabel: string;
  summary: string;
  keyLevels: { type: "support" | "resistance" | "target"; price: number; label: string }[];
}

export const mockAIAnalysis: Record<string, AIMarketAnalysis> = {
  BTC: {
    trend: "bullish",
    trendLabel: "多头占优",
    summary:
      "BTC 日线级别处于上升通道，$68,000 为关键阻力位。MACD 金叉形成，成交量温和放大，多头动能增强。ETF 持续净流入为价格提供结构性支撑，短期关注突破 $68,000 后的加速上行可能。回踩 $65,800 支撑位可考虑布局。",
    keyLevels: [
      { type: "support", price: 65800, label: "强支撑" },
      { type: "resistance", price: 68000, label: "关键阻力" },
      { type: "target", price: 72500, label: "目标位" },
    ],
  },
  ETH: {
    trend: "bearish",
    trendLabel: "短期承压",
    summary:
      "ETH 跌破 $3,500 短期支撑，4H 级别呈现下降趋势。ETH/BTC 汇率持续走弱，资金向 BTC 集中。但 Dencun 升级后 L2 生态活跃度提升，中期基本面改善。关注 $3,200 关键支撑位，跌破则可能测试 $3,000。",
    keyLevels: [
      { type: "support", price: 3200, label: "关键支撑" },
      { type: "support", price: 3000, label: "强支撑" },
      { type: "resistance", price: 3520, label: "阻力位" },
    ],
  },
  SOL: {
    trend: "bullish",
    trendLabel: "强势上攻",
    summary:
      "SOL 受 Firedancer 升级利好推动，突破 $175 阻力位后加速上行。链上活跃地址数创新高，DeFi TVL 持续增长。成交量显著放大，多头趋势确立。目标看向 $195-$200 区间，回踩 $165 为较好的加仓机会。",
    keyLevels: [
      { type: "support", price: 165, label: "回踩支撑" },
      { type: "resistance", price: 185, label: "短期阻力" },
      { type: "target", price: 195, label: "目标位" },
    ],
  },
  BNB: {
    trend: "neutral",
    trendLabel: "横盘整理",
    summary:
      "BNB 在 $590-$605 区间窄幅震荡，缺乏明确方向。Binance 生态基本面稳定，但市场关注度被 SOL 和 meme 币分流。等待放量突破方向确认，上破 $610 看多，下破 $585 看空。",
    keyLevels: [
      { type: "support", price: 585, label: "区间下沿" },
      { type: "resistance", price: 610, label: "区间上沿" },
    ],
  },
  DOGE: {
    trend: "bullish",
    trendLabel: "Meme 热潮",
    summary:
      "DOGE 受社交媒体热度带动，日内涨幅近 9%。成交量暴增 300%，短线动能极强。但 meme 币波动剧烈，追高风险较大。$0.15 为本轮启动位，跌回此位下方则热度消退。RSI 已进入超买区间，注意回调风险。",
    keyLevels: [
      { type: "support", price: 0.15, label: "启动位" },
      { type: "resistance", price: 0.18, label: "目标阻力" },
    ],
  },
  SUI: {
    trend: "bullish",
    trendLabel: "生态爆发",
    summary:
      "SUI 受生态项目密集上线推动，日涨近 8%。TVL 增速在所有 L1 中排名第一，开发者活跃度持续攀升。技术面突破下降趋势线，中期看涨。但作为新公链波动较大，建议分批建仓。",
    keyLevels: [
      { type: "support", price: 1.23, label: "突破回踩" },
      { type: "target", price: 1.5, label: "目标位" },
    ],
  },
};

// 对没有专门分析的币种提供默认分析
export function getAIAnalysis(symbol: string): AIMarketAnalysis {
  if (mockAIAnalysis[symbol]) return mockAIAnalysis[symbol];
  const coin = mockMarketCoins.find((c) => c.symbol === symbol);
  if (!coin) {
    return {
      trend: "neutral",
      trendLabel: "数据不足",
      summary: "暂无足够数据生成分析，请关注后续更新。",
      keyLevels: [],
    };
  }
  const trend = coin.change24h > 2 ? "bullish" : coin.change24h < -2 ? "bearish" : "neutral";
  return {
    trend,
    trendLabel: trend === "bullish" ? "偏多" : trend === "bearish" ? "偏空" : "震荡",
    summary: `${coin.name} 过去24小时${coin.change24h >= 0 ? "上涨" : "下跌"} ${Math.abs(coin.change24h).toFixed(2)}%，价格在 $${coin.low24h.toLocaleString()} - $${coin.high24h.toLocaleString()} 区间波动。成交量${coin.volume24h > 1_000_000_000 ? "较为活跃" : "相对清淡"}，关注关键支撑阻力位的突破情况。`,
    keyLevels: [
      { type: "support", price: coin.low24h, label: "24h低点" },
      { type: "resistance", price: coin.high24h, label: "24h高点" },
    ],
  };
}

// ─── KOL 观点聚合 ───

export interface KOLOpinion {
  kolId: string;
  kolName: string;
  kolAvatar: string;
  sentiment: "bullish" | "bearish" | "neutral";
  opinion: string;
  timeAgo: string;
  source: string;
}

export const mockKOLOpinions: Record<string, KOLOpinion[]> = {
  BTC: [
    {
      kolId: "kol-1",
      kolName: "加密之王",
      kolAvatar: "加",
      sentiment: "bullish",
      opinion: "看多，目标 $72,500，MACD 金叉确认上行趋势",
      timeAgo: "2小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-3",
      kolName: "宏观巨鲸",
      kolAvatar: "宏",
      sentiment: "bullish",
      opinion: "CPI 数据利好，降息预期升温，BTC 中期看涨",
      timeAgo: "5小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-5",
      kolName: "短线之神",
      kolAvatar: "短",
      sentiment: "bearish",
      opinion: "短线超买，建议等回踩 $65,800 再入场",
      timeAgo: "3小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-6",
      kolName: "链上智者",
      kolAvatar: "链",
      sentiment: "bullish",
      opinion: "交易所净流出量增加，筹码向长期持有者转移，看涨信号",
      timeAgo: "6小时前",
      source: "直播提及",
    },
  ],
  ETH: [
    {
      kolId: "kol-2",
      kolName: "DeFi 大师",
      kolAvatar: "D",
      sentiment: "bullish",
      opinion: "L2 生态爆发利好 ETH 长期价值，短期回调是布局机会",
      timeAgo: "1小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-1",
      kolName: "加密之王",
      kolAvatar: "加",
      sentiment: "bearish",
      opinion: "ETH/BTC 汇率走弱，资金流向 BTC，短期不建议重仓",
      timeAgo: "4小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-3",
      kolName: "宏观巨鲸",
      kolAvatar: "宏",
      sentiment: "neutral",
      opinion: "等待 ETH ETF 上市后资金流入数据再做判断",
      timeAgo: "6小时前",
      source: "直播提及",
    },
  ],
  SOL: [
    {
      kolId: "kol-4",
      kolName: "山寨猎手",
      kolAvatar: "山",
      sentiment: "bullish",
      opinion: "SOL 生态项目密度追上 ETH，Firedancer 升级是催化剂",
      timeAgo: "2小时前",
      source: "直播提及",
    },
    {
      kolId: "kol-5",
      kolName: "短线之神",
      kolAvatar: "短",
      sentiment: "bullish",
      opinion: "突破 $175 阻力位，量价配合良好，目标 $195",
      timeAgo: "3小时前",
      source: "直播提及",
    },
  ],
  DOGE: [
    {
      kolId: "kol-5",
      kolName: "短线之神",
      kolAvatar: "短",
      sentiment: "bullish",
      opinion: "Meme 热潮短线机会，但不建议追高，等回踩 $0.15 再入",
      timeAgo: "1小时前",
      source: "直播提及",
    },
  ],
};

// ─── 交易所排行（AI 评级）───

export const mockExchanges: Exchange[] = [
  {
    id: "binance",
    name: "Binance",
    logo: "B",
    color: "#F3BA2F",
    aiScore: 95,
    volume24h: 18_200_000_000,
    markets: 1420,
    users: "1.5亿+",
    founded: 2017,
    headquarters: "全球分布",
    hasProofOfReserves: true,
    securityLevel: "AAA",
    features: ["现货", "合约", "Launchpad", "理财", "NFT"],
    aiSummary: "综合实力最强，流动性和交易深度全球领先",
  },
  {
    id: "okx",
    name: "OKX",
    logo: "O",
    color: "#000000",
    aiScore: 91,
    volume24h: 8_500_000_000,
    markets: 680,
    users: "5000万+",
    founded: 2017,
    headquarters: "塞舌尔",
    hasProofOfReserves: true,
    securityLevel: "AAA",
    features: ["现货", "合约", "Web3钱包", "DEX聚合"],
    aiSummary: "衍生品交易深度优秀，Web3 钱包生态领先",
  },
  {
    id: "bybit",
    name: "Bybit",
    logo: "B",
    color: "#F7A600",
    aiScore: 87,
    volume24h: 6_200_000_000,
    markets: 520,
    users: "3000万+",
    founded: 2018,
    headquarters: "迪拜",
    hasProofOfReserves: true,
    securityLevel: "AA",
    features: ["现货", "合约", "跟单", "Launchpad"],
    aiSummary: "合约交易体验流畅，跟单系统成熟度高",
  },
  {
    id: "coinbase",
    name: "Coinbase",
    logo: "C",
    color: "#0052FF",
    aiScore: 89,
    volume24h: 3_800_000_000,
    markets: 380,
    users: "1.1亿+",
    founded: 2012,
    headquarters: "美国",
    hasProofOfReserves: true,
    securityLevel: "AAA",
    features: ["现货", "质押", "机构托管", "合规"],
    aiSummary: "合规性最高，美国上市公司，机构首选",
  },
  {
    id: "bitget",
    name: "Bitget",
    logo: "B",
    color: "#00F0FF",
    aiScore: 83,
    volume24h: 4_100_000_000,
    markets: 610,
    users: "2500万+",
    founded: 2018,
    headquarters: "新加坡",
    hasProofOfReserves: true,
    securityLevel: "AA",
    features: ["现货", "合约", "跟单", "Launchpool"],
    aiSummary: "跟单交易功能突出，新币上线速度快",
  },
  {
    id: "kucoin",
    name: "KuCoin",
    logo: "K",
    color: "#23AF91",
    aiScore: 79,
    volume24h: 1_800_000_000,
    markets: 890,
    users: "3000万+",
    founded: 2017,
    headquarters: "塞舌尔",
    hasProofOfReserves: true,
    securityLevel: "A",
    features: ["现货", "合约", "借贷", "交易机器人"],
    aiSummary: "小币种丰富度最高，交易机器人功能完善",
  },
  {
    id: "gateio",
    name: "Gate.io",
    logo: "G",
    color: "#2354E6",
    aiScore: 76,
    volume24h: 2_300_000_000,
    markets: 1750,
    users: "1600万+",
    founded: 2013,
    headquarters: "开曼群岛",
    hasProofOfReserves: true,
    securityLevel: "A",
    features: ["现货", "合约", "Startup", "量化"],
    aiSummary: "交易对数量行业第一，新项目首发频率高",
  },
  {
    id: "htx",
    name: "HTX",
    logo: "H",
    color: "#2B3139",
    aiScore: 72,
    volume24h: 1_200_000_000,
    markets: 620,
    users: "1000万+",
    founded: 2013,
    headquarters: "塞舌尔",
    hasProofOfReserves: true,
    securityLevel: "A",
    features: ["现货", "合约", "质押", "Primelist"],
    aiSummary: "老牌交易所，亚太市场用户基数大",
  },
];

// ─── KOL 热度排行（AI 评级）───

export const mockKOLRankings: KOLRanking[] = [
  {
    kolId: "kol-3",
    displayName: "宏观巨鲸",
    avatar: "宏",
    tradingStyle: "宏观分析 · 波段交易",
    followers: 156800,
    accuracy: 75,
    aiScore: 92,
    weeklyViews: 892000,
    sentimentTrend: "bearish",
    topCoin: "BTC",
    aiReason: "近30天准确率行业领先，宏观判断精准度持续提升",
  },
  {
    kolId: "kol-1",
    displayName: "加密之王",
    avatar: "加",
    tradingStyle: "技术分析 · 中长线",
    followers: 128500,
    accuracy: 72,
    aiScore: 88,
    weeklyViews: 756000,
    sentimentTrend: "bullish",
    topCoin: "BTC",
    aiReason: "技术分析稳定输出，BTC 长线判断一致性高",
  },
  {
    kolId: "kol-6",
    displayName: "链上智者",
    avatar: "链",
    tradingStyle: "链上分析 · 数据驱动",
    followers: 91300,
    accuracy: 70,
    aiScore: 85,
    weeklyViews: 534000,
    sentimentTrend: "bullish",
    topCoin: "ETH",
    aiReason: "链上数据解读深度领先，巨鲸追踪命中率高",
  },
  {
    kolId: "kol-2",
    displayName: "DeFi 大师",
    avatar: "D",
    tradingStyle: "基本面分析 · DeFi",
    followers: 89200,
    accuracy: 68,
    aiScore: 82,
    weeklyViews: 423000,
    sentimentTrend: "bullish",
    topCoin: "ETH",
    aiReason: "DeFi 协议分析专业度高，收益策略实操性强",
  },
  {
    kolId: "kol-4",
    displayName: "山寨猎手",
    avatar: "山",
    tradingStyle: "项目研究 · 早期投资",
    followers: 67400,
    accuracy: 61,
    aiScore: 78,
    weeklyViews: 312000,
    sentimentTrend: "bullish",
    topCoin: "SUI",
    aiReason: "新项目挖掘能力突出，SUI 生态布局前瞻性强",
  },
  {
    kolId: "kol-5",
    displayName: "短线之神",
    avatar: "短",
    tradingStyle: "超短线 · 合约交易",
    followers: 203100,
    accuracy: 58,
    aiScore: 75,
    weeklyViews: 1_280_000,
    sentimentTrend: "neutral",
    topCoin: "BTC",
    aiReason: "直播互动量最高，但合约胜率波动较大需注意风险",
  },
];
