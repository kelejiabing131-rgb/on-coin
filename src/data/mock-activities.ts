import type { PredictionEvent, PredictionLeaderboard, KOLLeaderboard } from "@/types/activity";

// ─── 竞猜题目（Polymarket 风格）───

export const mockPredictions: PredictionEvent[] = [
  // ═══════════════════════════════════
  //  进行中 — active
  // ═══════════════════════════════════

  // ── 币圈 ──
  {
    id: "pred-1",
    category: "crypto",
    icon: "🟠",
    question: "BTC 本月会突破 $70,000 吗？",
    description:
      "BTC 近期在 $67,000 附近震荡，ETF 资金持续净流入。多头认为 $70,000 只是时间问题，空头则认为短期阻力极强。本题以 UTC 时间 3 月 31 日 23:59 的 Binance 现货价格为准。",
    options: [
      { id: "yes", label: "是", percentage: 62, color: "#22c55e" },
      { id: "no", label: "否", percentage: 38, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-03-31T23:59:00Z",
    settleTime: "2025-03-31T23:59:00Z",
    totalParticipants: 3421,
    volume: 890000,
    aiReason: "BTC 接近关键阻力位，ETF 资金持续流入，多空分歧加大",
    featured: true,
    createdAt: "2025-03-01T00:00:00Z",
    kols: [
      { kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", choiceOptionId: "yes" },
      { kolId: "kol-afei", name: "币圈阿飞", avatar: "飞", choiceOptionId: "yes" },
      { kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-2",
    category: "crypto",
    icon: "🕵️",
    question: "中本聪 2025 年会现身吗？",
    description:
      "中本聪自 2010 年最后一次活动以来已消失 15 年。HBO 纪录片指向 Peter Todd，但未获证实。本题「现身」定义：本人公开承认身份并提供密码学证明（签名创世区块私钥）。",
    options: [
      { id: "yes", label: "是", percentage: 2, color: "#22c55e" },
      { id: "no", label: "否", percentage: 98, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-12-31T23:59:00Z",
    settleTime: "2025-12-31T23:59:00Z",
    totalParticipants: 8923,
    volume: 2400000,
    aiReason: "概率极低但话题度极高，长期开放的趣味竞猜",
    featured: true,
    createdAt: "2025-01-01T00:00:00Z",
    kols: [
      { kolId: "kol-satoshi-fan", name: "SatoshiFan", avatar: "S", choiceOptionId: "no" },
      { kolId: "kol-hodler", name: "HODLer", avatar: "H", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-3",
    category: "crypto",
    icon: "🐸",
    question: "下一个 100x Meme 币会从哪个生态出来？",
    description:
      "Meme 币赛道持续火热。SOL 生态凭借 pump.fun 主导 2024，BASE 生态紧追其后。本题以下一个市值从 $100K 涨到 $10M+（100 倍）的 Meme 币所在链为准。",
    options: [
      { id: "sol", label: "SOL", percentage: 52, color: "#9945FF" },
      { id: "eth", label: "ETH", percentage: 18, color: "#627EEA" },
      { id: "base", label: "BASE", percentage: 24, color: "#0052FF" },
      { id: "other", label: "其他", percentage: 6, color: "#888" },
    ],
    status: "active",
    deadline: "2025-06-30T23:59:00Z",
    settleTime: "2025-06-30T23:59:00Z",
    totalParticipants: 5678,
    volume: 1560000,
    aiReason: "SOL 生态 Meme 基础设施最成熟，但 BASE 增速惊人",
    featured: true,
    createdAt: "2025-03-01T00:00:00Z",
    kols: [
      { kolId: "kol-alpha-seeker", name: "AlphaSeeker", avatar: "A", choiceOptionId: "sol" },
      { kolId: "kol-jiucai", name: "小韭菜逆袭", avatar: "韭", choiceOptionId: "base" },
    ],
  },
  {
    id: "pred-4",
    category: "crypto",
    icon: "⚡",
    question: "明天会是币圈黑天鹅日吗？",
    description:
      "黑天鹅日定义：BTC 24 小时内跌幅超过 10%，或主流交易所出现重大安全事件/暂停提币。每天滚动更新，当天 UTC 0:00 - 23:59 为结算区间。",
    options: [
      { id: "yes", label: "是", percentage: 8, color: "#ef4444" },
      { id: "no", label: "否", percentage: 92, color: "#22c55e" },
    ],
    status: "active",
    deadline: "2025-03-08T00:00:00Z",
    settleTime: "2025-03-08T23:59:00Z",
    totalParticipants: 4210,
    volume: 980000,
    aiReason: "近期市场波动率偏低，但宏观不确定性仍存",
    createdAt: "2025-03-07T00:00:00Z",
    kols: [
      { kolId: "kol-defi-wang", name: "DeFi 老王", avatar: "王", choiceOptionId: "no" },
      { kolId: "kol-bull-hunter", name: "牛市猎手", avatar: "牛", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-5",
    category: "crypto",
    icon: "💎",
    question: "ETH 3 月底前能站上 $4,000 吗？",
    description:
      "ETH 近期表现弱于 BTC，ETH/BTC 汇率持续下滑。但 L2 生态爆发和 EIP-4844 升级带来的降费效应可能提振价格。以 3 月 31 日 UTC 23:59 Binance 现货价格为准。",
    options: [
      { id: "yes", label: "是", percentage: 28, color: "#22c55e" },
      { id: "no", label: "否", percentage: 72, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-03-31T23:59:00Z",
    settleTime: "2025-03-31T23:59:00Z",
    totalParticipants: 2156,
    volume: 670000,
    aiReason: "ETH/BTC 汇率持续走弱，但 L2 生态活跃度在提升",
    createdAt: "2025-03-01T00:00:00Z",
    kols: [
      { kolId: "kol-bitexia", name: "比特侠", avatar: "侠", choiceOptionId: "yes" },
      { kolId: "kol-laosiji", name: "链上老司机", avatar: "链", choiceOptionId: "no" },
    ],
  },

  // ── 金融 ──
  {
    id: "pred-6",
    category: "finance",
    icon: "🏦",
    question: "美联储 3 月会降息吗？",
    description:
      "CME FedWatch 工具显示市场对 3 月降息的预期较低。但通胀数据持续回落，就业市场也出现放缓迹象。以 FOMC 3 月会议声明为准。",
    options: [
      { id: "yes", label: "是", percentage: 12, color: "#22c55e" },
      { id: "no", label: "否", percentage: 88, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-03-19T18:00:00Z",
    settleTime: "2025-03-19T18:30:00Z",
    totalParticipants: 3890,
    volume: 1200000,
    aiReason: "CME 数据显示 3 月降息概率仅 12%，但市场关注鲍威尔措辞",
    createdAt: "2025-03-01T00:00:00Z",
    kols: [
      { kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-7",
    category: "finance",
    icon: "📈",
    question: "特斯拉 Q1 财报会超市场预期吗？",
    description:
      "特斯拉 Q1 交付量预期约 45 万辆。FSD v12 全面推送和 Cybertruck 产能爬坡是两大看点。以财报发布后华尔街分析师共识为准（beat / miss / in-line）。",
    options: [
      { id: "beat", label: "超预期", percentage: 35 },
      { id: "miss", label: "不及预期", percentage: 42 },
      { id: "inline", label: "符合预期", percentage: 23 },
    ],
    status: "active",
    deadline: "2025-04-20T00:00:00Z",
    settleTime: "2025-04-22T00:00:00Z",
    totalParticipants: 1876,
    volume: 520000,
    aiReason: "交付量预期偏弱，但 FSD 收入可能带来惊喜",
    createdAt: "2025-03-05T00:00:00Z",
  },

  // ── Meme / 文化 ──
  {
    id: "pred-8",
    category: "meme",
    icon: "🚀",
    question: "马斯克本周会发币圈相关推文吗？",
    description:
      "马斯克经常在推特上提及 DOGE、BTC 等加密货币，每次发推都会引发市场波动。统计范围：本周一到周日 UTC 时间内的所有 @elonmusk 推文，包含 crypto/BTC/DOGE/blockchain 等关键词即算。",
    options: [
      { id: "yes", label: "是", percentage: 78, color: "#22c55e" },
      { id: "no", label: "否", percentage: 22, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-03-09T23:59:00Z",
    settleTime: "2025-03-10T00:00:00Z",
    totalParticipants: 6543,
    volume: 430000,
    aiReason: "马斯克平均每周发 2-3 条币圈相关推文，概率很高",
    createdAt: "2025-03-03T00:00:00Z",
    kols: [
      { kolId: "kol-diamond-hand", name: "DiamondHand", avatar: "D", choiceOptionId: "yes" },
      { kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", choiceOptionId: "yes" },
    ],
  },
  {
    id: "pred-9",
    category: "meme",
    icon: "👔",
    question: "V 神下次公开演讲穿什么？",
    description:
      "Vitalik Buterin 以独特的穿搭风格闻名。从独角兽 T 恤到拖鞋出席正式场合，他的穿着总是让人意想不到。以下次公开演讲或会议的官方照片/视频为准。",
    options: [
      { id: "tshirt", label: "T恤", percentage: 65, color: "#627EEA" },
      { id: "suit", label: "正装", percentage: 5, color: "#333" },
      { id: "hoodie", label: "帽衫", percentage: 22, color: "#666" },
      { id: "other", label: "其他", percentage: 8, color: "#888" },
    ],
    status: "active",
    deadline: "2025-04-01T00:00:00Z",
    settleTime: "2025-04-01T00:00:00Z",
    totalParticipants: 2345,
    volume: 180000,
    aiReason: "V 神 90% 的公开场合都穿 T 恤，但偶尔会出人意料",
    createdAt: "2025-03-01T00:00:00Z",
  },

  // ── 热门话题 ──
  {
    id: "pred-10",
    category: "trending",
    icon: "⚖️",
    question: "SEC 2025 年会批准 SOL ETF 吗？",
    description:
      "继 BTC 和 ETH 现货 ETF 获批后，市场对 SOL ETF 的期待升温。多家机构已提交申请，但 SEC 对 SOL 是否属于证券的态度仍不明朗。",
    options: [
      { id: "yes", label: "是", percentage: 32, color: "#22c55e" },
      { id: "no", label: "否", percentage: 68, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-12-31T23:59:00Z",
    settleTime: "2025-12-31T23:59:00Z",
    totalParticipants: 4567,
    volume: 1800000,
    aiReason: "BTC/ETH ETF 已获批，SOL 是下一个热门候选但监管阻力大",
    createdAt: "2025-01-15T00:00:00Z",
    kols: [
      { kolId: "kol-satoshi-fan", name: "SatoshiFan", avatar: "S", choiceOptionId: "yes" },
      { kolId: "kol-defi-wang", name: "DeFi 老王", avatar: "王", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-11",
    category: "trending",
    icon: "🏆",
    question: "币安 2025 年会推出自己的 L2 链吗？",
    description:
      "随着 BNB Chain 生态发展，币安是否会跟进推出专属 L2。参考 Coinbase 推出 BASE 的先例，市场对此猜测颇多。",
    options: [
      { id: "yes", label: "是", percentage: 45, color: "#22c55e" },
      { id: "no", label: "否", percentage: 55, color: "#ef4444" },
    ],
    status: "active",
    deadline: "2025-12-31T23:59:00Z",
    settleTime: "2025-12-31T23:59:00Z",
    totalParticipants: 2890,
    volume: 760000,
    aiReason: "Coinbase 已推出 BASE，币安有动力跟进但合规压力大",
    createdAt: "2025-02-01T00:00:00Z",
  },

  // ═══════════════════════════════════
  //  已结算 — settled
  // ═══════════════════════════════════

  {
    id: "pred-20",
    category: "crypto",
    icon: "🟠",
    question: "BTC 2 月底能守住 $60,000 吗？",
    description: "以 2 月 28 日 UTC 23:59 Binance 现货价格为准。",
    options: [
      { id: "yes", label: "是", percentage: 71, color: "#22c55e" },
      { id: "no", label: "否", percentage: 29, color: "#ef4444" },
    ],
    status: "settled",
    resultOptionId: "yes",
    deadline: "2025-02-28T23:59:00Z",
    settleTime: "2025-02-28T23:59:00Z",
    totalParticipants: 5432,
    volume: 1500000,
    aiReason: "ETF 资金面支撑强劲，链上数据偏多",
    createdAt: "2025-02-15T00:00:00Z",
    kols: [
      { kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", choiceOptionId: "yes" },
      { kolId: "kol-bitexia", name: "比特侠", avatar: "侠", choiceOptionId: "yes" },
      { kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", choiceOptionId: "yes" },
    ],
  },
  {
    id: "pred-21",
    category: "meme",
    icon: "🐶",
    question: "DOGE 2 月能涨 50% 吗？",
    description: "以 2 月 1 日开盘价为基准，2 月 28 日收盘价涨幅是否达到 50%。",
    options: [
      { id: "yes", label: "是", percentage: 25, color: "#22c55e" },
      { id: "no", label: "否", percentage: 75, color: "#ef4444" },
    ],
    status: "settled",
    resultOptionId: "no",
    deadline: "2025-02-28T23:59:00Z",
    settleTime: "2025-02-28T23:59:00Z",
    totalParticipants: 3210,
    volume: 890000,
    aiReason: "DOGE 缺乏基本面催化剂，涨 50% 需要重大利好",
    createdAt: "2025-02-01T00:00:00Z",
    kols: [
      { kolId: "kol-jiucai", name: "小韭菜逆袭", avatar: "韭", choiceOptionId: "yes" },
      { kolId: "kol-hodler", name: "HODLer", avatar: "H", choiceOptionId: "no" },
    ],
  },
  {
    id: "pred-22",
    category: "finance",
    icon: "🏦",
    question: "美联储 1 月会降息吗？",
    description: "以 FOMC 1 月会议声明为准。",
    options: [
      { id: "yes", label: "是", percentage: 5, color: "#22c55e" },
      { id: "no", label: "否", percentage: 95, color: "#ef4444" },
    ],
    status: "settled",
    resultOptionId: "no",
    deadline: "2025-01-29T18:00:00Z",
    settleTime: "2025-01-29T18:30:00Z",
    totalParticipants: 4560,
    volume: 1300000,
    aiReason: "1 月降息概率极低，市场已充分预期",
    createdAt: "2025-01-15T00:00:00Z",
  },
  {
    id: "pred-23",
    category: "trending",
    icon: "🎮",
    question: "Steam 2025 年会接受加密货币支付吗？",
    description: "Steam 曾在 2018 年下架 BTC 支付。以 Steam 官方公告为准。",
    options: [
      { id: "yes", label: "是", percentage: 15, color: "#22c55e" },
      { id: "no", label: "否", percentage: 85, color: "#ef4444" },
    ],
    status: "settled",
    resultOptionId: "no",
    deadline: "2025-03-01T00:00:00Z",
    settleTime: "2025-03-01T00:00:00Z",
    totalParticipants: 1890,
    volume: 450000,
    aiReason: "Valve 对加密货币态度保守，短期内不太可能",
    createdAt: "2025-01-01T00:00:00Z",
  },

  // ═══════════════════════════════════
  //  即将开始 — upcoming
  // ═══════════════════════════════════

  {
    id: "pred-30",
    category: "crypto",
    icon: "🌊",
    question: "SOL 4 月会创历史新高吗？",
    description:
      "SOL 历史最高价约 $260（2021 年 11 月）。Firedancer 升级和 Meme 生态热度是两大催化剂。以 4 月 30 日 UTC 23:59 前是否触及 $261 为准。",
    options: [
      { id: "yes", label: "是", percentage: 50, color: "#22c55e" },
      { id: "no", label: "否", percentage: 50, color: "#ef4444" },
    ],
    status: "upcoming",
    deadline: "2025-04-01T00:00:00Z",
    settleTime: "2025-04-30T23:59:00Z",
    totalParticipants: 0,
    volume: 0,
    aiReason: "SOL 生态热度持续，Firedancer 升级预期利好",
    createdAt: "2025-03-07T00:00:00Z",
  },
  {
    id: "pred-31",
    category: "meme",
    icon: "🤖",
    question: "下一个爆火 Meme 币主题是什么？",
    description:
      "Meme 币主题不断迭代——从动物（DOGE/SHIB）到 AI（TAO）到政治。预测下一个市值进入 Top 100 的新 Meme 币主题。",
    options: [
      { id: "ai", label: "AI", percentage: 50, color: "#8B5CF6" },
      { id: "animal", label: "动物", percentage: 20, color: "#F59E0B" },
      { id: "politics", label: "政治", percentage: 20, color: "#EF4444" },
      { id: "other", label: "其他", percentage: 10, color: "#888" },
    ],
    status: "upcoming",
    deadline: "2025-04-01T00:00:00Z",
    settleTime: "2025-06-30T23:59:00Z",
    totalParticipants: 0,
    volume: 0,
    aiReason: "AI 叙事当前最热，但 Meme 币主题变化极快",
    createdAt: "2025-03-07T00:00:00Z",
  },
  {
    id: "pred-32",
    category: "finance",
    icon: "🥇",
    question: "黄金 Q2 能突破 $2,500 吗？",
    description:
      "黄金近期在 $2,300 附近创历史新高。地缘政治紧张和降息预期是两大推动力。以 6 月 30 日 UTC 23:59 前是否触及 $2,500 为准。",
    options: [
      { id: "yes", label: "是", percentage: 50, color: "#22c55e" },
      { id: "no", label: "否", percentage: 50, color: "#ef4444" },
    ],
    status: "upcoming",
    deadline: "2025-04-01T00:00:00Z",
    settleTime: "2025-06-30T23:59:00Z",
    totalParticipants: 0,
    volume: 0,
    aiReason: "央行持续购金 + 降息预期，黄金基本面偏强",
    createdAt: "2025-03-07T00:00:00Z",
  },
];

// ─── 分类标签 ───

export const categoryLabels: Record<string, string> = {
  all: "全部",
  crypto: "币圈",
  finance: "金融",
  meme: "Meme",
  trending: "热门话题",
};

// ─── 排行榜（日 / 周 / 月）───

export type LeaderboardPeriod = "daily" | "weekly" | "monthly";

export const mockLeaderboards: Record<LeaderboardPeriod, PredictionLeaderboard[]> = {
  daily: [
    { rank: 1, userId: "u-005", username: "比特侠", avatar: "侠", correctCount: 4, totalCount: 5, winRate: 80, earned: 2800, streak: 4 },
    { rank: 2, userId: "u-001", username: "CryptoAce", avatar: "A", correctCount: 3, totalCount: 4, winRate: 75, earned: 2200, streak: 3 },
    { rank: 3, userId: "u-009", username: "小韭菜逆袭", avatar: "韭", correctCount: 3, totalCount: 4, winRate: 75, earned: 1900, streak: 2 },
    { rank: 4, userId: "u-003", username: "DiamondHand", avatar: "D", correctCount: 2, totalCount: 3, winRate: 67, earned: 1500, streak: 2 },
    { rank: 5, userId: "u-007", username: "牛市猎手", avatar: "牛", correctCount: 2, totalCount: 4, winRate: 50, earned: 1200, streak: 0 },
    { rank: 6, userId: "u-002", username: "MoonBoy", avatar: "M", correctCount: 2, totalCount: 3, winRate: 67, earned: 1100, streak: 1 },
    { rank: 7, userId: "u-010", username: "HODLer", avatar: "H", correctCount: 1, totalCount: 3, winRate: 33, earned: 800, streak: 0 },
    { rank: 8, userId: "u-004", username: "链上老司机", avatar: "链", correctCount: 1, totalCount: 2, winRate: 50, earned: 600, streak: 1 },
    { rank: 9, userId: "u-006", username: "SatoshiFan", avatar: "S", correctCount: 1, totalCount: 3, winRate: 33, earned: 500, streak: 0 },
    { rank: 10, userId: "u-008", username: "AlphaSeeker", avatar: "A", correctCount: 1, totalCount: 2, winRate: 50, earned: 400, streak: 1 },
  ],
  weekly: [
    { rank: 1, userId: "u-001", username: "CryptoAce", avatar: "A", correctCount: 12, totalCount: 15, winRate: 80, earned: 8500, streak: 5 },
    { rank: 2, userId: "u-002", username: "MoonBoy", avatar: "M", correctCount: 10, totalCount: 14, winRate: 71, earned: 7200, streak: 3 },
    { rank: 3, userId: "u-003", username: "DiamondHand", avatar: "D", correctCount: 9, totalCount: 13, winRate: 69, earned: 6400, streak: 2 },
    { rank: 4, userId: "u-005", username: "比特侠", avatar: "侠", correctCount: 8, totalCount: 12, winRate: 67, earned: 5600, streak: 4 },
    { rank: 5, userId: "u-004", username: "链上老司机", avatar: "链", correctCount: 8, totalCount: 13, winRate: 62, earned: 4800, streak: 0 },
    { rank: 6, userId: "u-006", username: "SatoshiFan", avatar: "S", correctCount: 7, totalCount: 11, winRate: 64, earned: 4200, streak: 1 },
    { rank: 7, userId: "u-007", username: "牛市猎手", avatar: "牛", correctCount: 6, totalCount: 10, winRate: 60, earned: 3500, streak: 0 },
    { rank: 8, userId: "u-008", username: "AlphaSeeker", avatar: "A", correctCount: 6, totalCount: 11, winRate: 55, earned: 3100, streak: 2 },
    { rank: 9, userId: "u-009", username: "小韭菜逆袭", avatar: "韭", correctCount: 5, totalCount: 9, winRate: 56, earned: 2600, streak: 0 },
    { rank: 10, userId: "u-010", username: "HODLer", avatar: "H", correctCount: 4, totalCount: 8, winRate: 50, earned: 2100, streak: 1 },
  ],
  monthly: [
    { rank: 1, userId: "u-001", username: "CryptoAce", avatar: "A", correctCount: 45, totalCount: 58, winRate: 78, earned: 32500, streak: 5 },
    { rank: 2, userId: "u-002", username: "MoonBoy", avatar: "M", correctCount: 39, totalCount: 54, winRate: 72, earned: 28100, streak: 3 },
    { rank: 3, userId: "u-003", username: "DiamondHand", avatar: "D", correctCount: 35, totalCount: 50, winRate: 70, earned: 24800, streak: 2 },
    { rank: 4, userId: "u-004", username: "链上老司机", avatar: "链", correctCount: 32, totalCount: 48, winRate: 67, earned: 21200, streak: 0 },
    { rank: 5, userId: "u-005", username: "比特侠", avatar: "侠", correctCount: 30, totalCount: 46, winRate: 65, earned: 18900, streak: 4 },
    { rank: 6, userId: "u-006", username: "SatoshiFan", avatar: "S", correctCount: 28, totalCount: 44, winRate: 64, earned: 16500, streak: 1 },
    { rank: 7, userId: "u-007", username: "牛市猎手", avatar: "牛", correctCount: 25, totalCount: 40, winRate: 63, earned: 14200, streak: 0 },
    { rank: 8, userId: "u-008", username: "AlphaSeeker", avatar: "A", correctCount: 23, totalCount: 38, winRate: 61, earned: 12800, streak: 2 },
    { rank: 9, userId: "u-009", username: "小韭菜逆袭", avatar: "韭", correctCount: 20, totalCount: 35, winRate: 57, earned: 10500, streak: 0 },
    { rank: 10, userId: "u-010", username: "HODLer", avatar: "H", correctCount: 18, totalCount: 32, winRate: 56, earned: 9200, streak: 1 },
  ],
};

// ─── KOL 胜率排行榜（日 / 周 / 月）───

export const mockKOLLeaderboards: Record<LeaderboardPeriod, KOLLeaderboard[]> = {
  daily: [
    { rank: 1, kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", isVerified: true, correctCount: 3, totalCount: 3, winRate: 100, focusCoins: ["BTC", "ETH"], streak: 3 },
    { rank: 2, kolId: "kol-bitexia", name: "比特侠", avatar: "侠", isVerified: true, correctCount: 2, totalCount: 2, winRate: 100, focusCoins: ["BTC", "SOL"], streak: 2 },
    { rank: 3, kolId: "kol-laosiji", name: "链上老司机", avatar: "链", isVerified: true, correctCount: 2, totalCount: 3, winRate: 67, focusCoins: ["ETH", "SUI"], streak: 0 },
    { rank: 4, kolId: "kol-satoshi-fan", name: "SatoshiFan", avatar: "S", isVerified: false, correctCount: 1, totalCount: 2, winRate: 50, focusCoins: ["BTC", "SOL"], streak: 1 },
    { rank: 5, kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", isVerified: false, correctCount: 1, totalCount: 2, winRate: 50, focusCoins: ["BTC", "DOGE"], streak: 0 },
    { rank: 6, kolId: "kol-defi-wang", name: "DeFi 老王", avatar: "王", isVerified: true, correctCount: 1, totalCount: 3, winRate: 33, focusCoins: ["ETH", "AAVE"], streak: 0 },
    { rank: 7, kolId: "kol-afei", name: "币圈阿飞", avatar: "飞", isVerified: false, correctCount: 1, totalCount: 2, winRate: 50, focusCoins: ["BTC", "ETH"], streak: 1 },
    { rank: 8, kolId: "kol-bull-hunter", name: "牛市猎手", avatar: "牛", isVerified: true, correctCount: 0, totalCount: 2, winRate: 0, focusCoins: ["SOL", "AVAX"], streak: 0 },
  ],
  weekly: [
    { rank: 1, kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", isVerified: true, correctCount: 9, totalCount: 11, winRate: 82, focusCoins: ["BTC", "ETH"], streak: 5 },
    { rank: 2, kolId: "kol-laosiji", name: "链上老司机", avatar: "链", isVerified: true, correctCount: 7, totalCount: 9, winRate: 78, focusCoins: ["ETH", "SUI"], streak: 3 },
    { rank: 3, kolId: "kol-bitexia", name: "比特侠", avatar: "侠", isVerified: true, correctCount: 6, totalCount: 8, winRate: 75, focusCoins: ["BTC", "SOL"], streak: 2 },
    { rank: 4, kolId: "kol-satoshi-fan", name: "SatoshiFan", avatar: "S", isVerified: false, correctCount: 6, totalCount: 9, winRate: 67, focusCoins: ["BTC", "SOL"], streak: 0 },
    { rank: 5, kolId: "kol-defi-wang", name: "DeFi 老王", avatar: "王", isVerified: true, correctCount: 5, totalCount: 8, winRate: 63, focusCoins: ["ETH", "AAVE"], streak: 1 },
    { rank: 6, kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", isVerified: false, correctCount: 5, totalCount: 9, winRate: 56, focusCoins: ["BTC", "DOGE"], streak: 0 },
    { rank: 7, kolId: "kol-afei", name: "币圈阿飞", avatar: "飞", isVerified: false, correctCount: 4, totalCount: 7, winRate: 57, focusCoins: ["BTC", "ETH"], streak: 2 },
    { rank: 8, kolId: "kol-bull-hunter", name: "牛市猎手", avatar: "牛", isVerified: true, correctCount: 4, totalCount: 8, winRate: 50, focusCoins: ["SOL", "AVAX"], streak: 0 },
    { rank: 9, kolId: "kol-alpha-seeker", name: "AlphaSeeker", avatar: "A", isVerified: false, correctCount: 3, totalCount: 7, winRate: 43, focusCoins: ["DOGE", "PEPE"], streak: 0 },
    { rank: 10, kolId: "kol-diamond-hand", name: "DiamondHand", avatar: "D", isVerified: false, correctCount: 3, totalCount: 6, winRate: 50, focusCoins: ["BTC", "DOGE"], streak: 1 },
  ],
  monthly: [
    { rank: 1, kolId: "kol-crypto-ace", name: "CryptoAce", avatar: "A", isVerified: true, correctCount: 34, totalCount: 42, winRate: 81, focusCoins: ["BTC", "ETH"], streak: 5 },
    { rank: 2, kolId: "kol-bitexia", name: "比特侠", avatar: "侠", isVerified: true, correctCount: 28, totalCount: 38, winRate: 74, focusCoins: ["BTC", "SOL"], streak: 2 },
    { rank: 3, kolId: "kol-laosiji", name: "链上老司机", avatar: "链", isVerified: true, correctCount: 26, totalCount: 36, winRate: 72, focusCoins: ["ETH", "SUI"], streak: 3 },
    { rank: 4, kolId: "kol-defi-wang", name: "DeFi 老王", avatar: "王", isVerified: true, correctCount: 22, totalCount: 32, winRate: 69, focusCoins: ["ETH", "AAVE"], streak: 1 },
    { rank: 5, kolId: "kol-satoshi-fan", name: "SatoshiFan", avatar: "S", isVerified: false, correctCount: 20, totalCount: 30, winRate: 67, focusCoins: ["BTC", "SOL"], streak: 0 },
    { rank: 6, kolId: "kol-moonboy", name: "MoonBoy", avatar: "M", isVerified: false, correctCount: 18, totalCount: 28, winRate: 64, focusCoins: ["BTC", "DOGE"], streak: 0 },
    { rank: 7, kolId: "kol-bull-hunter", name: "牛市猎手", avatar: "牛", isVerified: true, correctCount: 16, totalCount: 26, winRate: 62, focusCoins: ["SOL", "AVAX"], streak: 0 },
    { rank: 8, kolId: "kol-afei", name: "币圈阿飞", avatar: "飞", isVerified: false, correctCount: 15, totalCount: 25, winRate: 60, focusCoins: ["BTC", "ETH"], streak: 2 },
    { rank: 9, kolId: "kol-alpha-seeker", name: "AlphaSeeker", avatar: "A", isVerified: false, correctCount: 14, totalCount: 24, winRate: 58, focusCoins: ["DOGE", "PEPE"], streak: 0 },
    { rank: 10, kolId: "kol-diamond-hand", name: "DiamondHand", avatar: "D", isVerified: false, correctCount: 12, totalCount: 22, winRate: 55, focusCoins: ["BTC", "DOGE"], streak: 1 },
  ],
};

// ─── 用户数据 ───

export const mockUserStats = {
  diamonds: 12350,
  streak: 3,
  weeklyParticipation: 8,
  weeklyWinRate: 62.5,
};
