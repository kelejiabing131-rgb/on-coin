import type { ConsensusMapData } from "@/types/consensus";

export const mockConsensusData: ConsensusMapData = {
  BTC: {
    gauge: {
      coinSymbol: "BTC",
      score: 72,
      direction: "看多",
      distribution: { bullish: 65, bearish: 20, neutral: 15 },
      kolCount: 12,
      timeWindow: "过去24小时",
      scoreDelta: 5,
    },
    rationale: {
      coinSymbol: "BTC",
      bullishRationales: [
        { label: "技术面突破", percentage: 55, sentiment: "bullish" },
        { label: "宏观降息预期", percentage: 30, sentiment: "bullish" },
        { label: "链上大额净流入", percentage: 15, sentiment: "bullish" },
      ],
      bearishRationales: [
        { label: "高位套牢盘压力", percentage: 45, sentiment: "bearish" },
        { label: "监管不确定性", percentage: 35, sentiment: "bearish" },
        { label: "资金费率过高", percentage: 20, sentiment: "bearish" },
      ],
    },
    divergences: [
      {
        id: "btc-div-1",
        coinSymbol: "BTC",
        type: "support_resistance",
        title: "支撑位 $62,000 是否有效",
        description: "KOL 对 BTC $62k 关键支撑位存在重大分歧",
        bullishKOLs: [
          { name: "CryptoKing", argument: "链上数据显示 $62k 有大量买单堆积" },
          { name: "BitMaster", argument: "历史回测该位置 3 次成功支撑" },
        ],
        bearishKOLs: [
          { name: "BearHunter", argument: "巨鲸钱包近期持续减仓，抛压增大" },
          { name: "ChainAnalyst", argument: "合约持仓量异常偏高，有连环清算风险" },
        ],
        heatScore: 88,
        updatedAt: "2024-03-15T14:30:00Z",
      },
      {
        id: "btc-div-2",
        coinSymbol: "BTC",
        type: "event",
        title: "今晚非农数据是否超预期",
        description: "非农数据将直接影响降息预期和风险资产走势",
        bullishKOLs: [
          { name: "MacroVision", argument: "ADP 数据已低于预期，非农大概率走弱" },
        ],
        bearishKOLs: [
          { name: "DataDriven", argument: "服务业就业仍强劲，非农可能超预期" },
          { name: "FedWatcher", argument: "即使数据弱，美联储短期也不会转鸽" },
        ],
        heatScore: 75,
        updatedAt: "2024-03-15T12:00:00Z",
      },
    ],
  },

  ETH: {
    gauge: {
      coinSymbol: "ETH",
      score: 58,
      direction: "中性",
      distribution: { bullish: 48, bearish: 30, neutral: 22 },
      kolCount: 9,
      timeWindow: "过去24小时",
      scoreDelta: -3,
    },
    rationale: {
      coinSymbol: "ETH",
      bullishRationales: [
        { label: "L2 生态爆发", percentage: 45, sentiment: "bullish" },
        { label: "ETF 资金持续流入", percentage: 35, sentiment: "bullish" },
        { label: "质押收益稳定", percentage: 20, sentiment: "bullish" },
      ],
      bearishRationales: [
        { label: "Gas 费用居高不下", percentage: 40, sentiment: "bearish" },
        { label: "Solana 竞争加剧", percentage: 35, sentiment: "bearish" },
        { label: "大额解锁抛压", percentage: 25, sentiment: "bearish" },
      ],
    },
    divergences: [
      {
        id: "eth-div-1",
        coinSymbol: "ETH",
        type: "indicator",
        title: "ETH/BTC 汇率是否触底反弹",
        description: "ETH/BTC 跌至 0.048，市场对汇率走势出现分歧",
        bullishKOLs: [
          { name: "EthMaxi", argument: "ETH/BTC 已到历史低位，反弹概率极高" },
          { name: "DeFiKing", argument: "L2 TVL 创新高，基本面支撑反弹" },
        ],
        bearishKOLs: [
          { name: "BTCOnly", argument: "BTC 主导地位会持续扩大到减半后" },
        ],
        heatScore: 65,
        updatedAt: "2024-03-15T10:00:00Z",
      },
    ],
  },

  SOL: {
    gauge: {
      coinSymbol: "SOL",
      score: 80,
      direction: "看多",
      distribution: { bullish: 72, bearish: 12, neutral: 16 },
      kolCount: 8,
      timeWindow: "过去24小时",
      scoreDelta: 12,
    },
    rationale: {
      coinSymbol: "SOL",
      bullishRationales: [
        { label: "生态项目爆发", percentage: 50, sentiment: "bullish" },
        { label: "Meme 币热度带动", percentage: 30, sentiment: "bullish" },
        { label: "TVL 持续增长", percentage: 20, sentiment: "bullish" },
      ],
      bearishRationales: [
        { label: "网络偶发宕机", percentage: 50, sentiment: "bearish" },
        { label: "代币集中度过高", percentage: 50, sentiment: "bearish" },
      ],
    },
    divergences: [
      {
        id: "sol-div-1",
        coinSymbol: "SOL",
        type: "macro",
        title: "SOL 能否突破 $200 历史前高",
        description: "SOL 连续上涨逼近前高，市场对突破前景分歧明显",
        bullishKOLs: [
          { name: "SolanaFan", argument: "生态增长速度远超上轮牛市" },
          { name: "AltSeason", argument: "资金正从 ETH 生态转向 SOL" },
        ],
        bearishKOLs: [
          { name: "CryptoSkeptic", argument: "前高附近套牢盘巨大，突破难度很高" },
        ],
        heatScore: 72,
        updatedAt: "2024-03-15T15:00:00Z",
      },
    ],
  },
};

export const consensusCoins = ["BTC", "ETH", "SOL"] as const;
