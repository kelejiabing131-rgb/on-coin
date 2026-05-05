// 认知盲区推荐
export interface CognitiveBlindSpot {
  id: string;
  userConcentration: string;
  blindSpotTrack: string;
  reason: string;
  socialProof: string;
  relatedStreamId: string;
  topicId: string;
}

// AI 速览主题
export interface TopicSummary {
  id: string;
  title: string;
  whatIsIt: string;
  whyNow: string[];
  connectionToUser: string;
  relatedClipIds: string[];
  relatedCoinSymbols: string[];
}

// 观点平衡
export interface ViewpointBalance {
  bullishPercent: number;
  bearishPercent: number;
  suggestion: string;
  bearishKolId: string;
}

// ===== Mock 数据 =====

export const mockBlindSpots: CognitiveBlindSpot[] = [
  {
    id: "bs-1",
    userConcentration: "L1 公链（BTC、ETH、SOL）",
    blindSpotTrack: "RWA（现实资产代币化）",
    reason:
      "你关注的 5 个币全部集中在 L1 公链赛道，但 RWA 赛道本月资金流入增长 340%，是当前增速最快的板块之一。",
    socialProof: "42% 相似持仓用户也在关注 RWA 赛道",
    relatedStreamId: "stream-2",
    topicId: "rwa",
  },
  {
    id: "bs-2",
    userConcentration: "现货交易 · 技术分析",
    blindSpotTrack: "链上数据分析",
    reason:
      "你偏好技术分析做判断，但链上数据（如巨鲸动向、交易所净流入）往往能提前 12-24 小时预警趋势变化。",
    socialProof: "37% 技术分析用户开始结合链上数据",
    relatedStreamId: "stream-5",
    topicId: "onchain",
  },
];

export const mockTopicSummaries: Record<string, TopicSummary> = {
  rwa: {
    id: "rwa",
    title: "RWA 赛道",
    whatIsIt:
      "RWA（Real World Assets）是将房产、国债、艺术品等现实世界资产代币化后搬到区块链上交易的赛道。简单来说，就是把「现实中的值钱东西」变成链上代币，让全球任何人都能参与投资，不再受地域和门槛限制。",
    whyNow: [
      "贝莱德（全球最大资管公司）推出链上国债基金 BUIDL，规模已突破 10 亿美金，传统金融巨头正式入场",
      "MakerDAO 超过 50% 的协议收入来自 RWA 资产，证明了链上承载现实资产的商业可行性",
      "美国 SEC 态度逐步转向友好，多个 RWA 项目获得合规批准，监管不确定性正在消退",
    ],
    connectionToUser:
      "你关注的 ETH 生态中，Centrifuge 和 Maple Finance 就是 RWA 赛道的代表项目。而 MakerDAO（你可能通过 DAI 了解过）也已经深度布局 RWA。所以 RWA 并不是完全陌生的领域——它和你已有的 DeFi 知识有很强的关联。",
    relatedClipIds: ["clip-3", "clip-5", "clip-7"],
    relatedCoinSymbols: ["ETH", "LINK", "DOT"],
  },
  onchain: {
    id: "onchain",
    title: "链上数据分析",
    whatIsIt:
      "链上数据分析是通过区块链上的公开交易记录来研判市场趋势的方法。不同于 K 线图只看价格，链上数据能看到「谁在买、谁在卖、钱往哪流」，相当于金融市场的 X 光片。",
    whyNow: [
      "近期多次市场大幅波动前，链上数据都提前 12-24 小时出现了异常信号（如交易所大额转入）",
      "Glassnode、Nansen 等链上分析工具的用户量半年翻倍，越来越多交易者把链上数据作为核心决策依据",
      "AI + 链上数据的结合正在降低分析门槛，你不需要自己看数据，AI 可以帮你解读关键信号",
    ],
    connectionToUser:
      "你擅长的技术分析关注的是「价格怎么动」，而链上数据关注的是「为什么动」。两者结合使用时，你的技术形态判断会多一层验证——比如当你看到 K 线双底形态时，如果链上数据也显示大户在囤币，那信号的可靠性就大大增加。",
    relatedClipIds: ["clip-1", "clip-4", "clip-8"],
    relatedCoinSymbols: ["BTC", "ETH", "LINK"],
  },
};

export const mockViewpointBalance: ViewpointBalance = {
  bullishPercent: 85,
  bearishPercent: 15,
  suggestion:
    "你最近 7 天关注的 KOL 中，绝大多数持看多观点。听听反面分析能帮助你更全面地评估风险，避免因观点单一而忽视潜在利空。",
  bearishKolId: "kol-4", // 山寨猎手 - 经常有反向观点
};

// 直播结束后的认知拓展推荐
export const mockStreamEndExplore = {
  text: "你今天学习了 BTC 技术分析，这位 KOL 也提到了链上巨鲸动向对行情的影响。链上数据分析是你认知版图中的空白区域。",
  topicId: "onchain",
  topicTitle: "链上数据分析",
};
