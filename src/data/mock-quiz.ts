import { QuizCard, AISubtitle, MissedHighlight, HeuristicPrompt } from "@/types";

// 每场直播最多 5 次答题卡
export const MAX_QUIZ_PER_SESSION = 5;

// 直播答题时间表：基于视频播放秒数触发（最多 5 条）
export const quizSchedule = [
  { quizId: "quiz-live-1", triggerTime: 20 },
  { quizId: "quiz-live-2", triggerTime: 55 },
  { quizId: "quiz-live-3", triggerTime: 95 },
  { quizId: "quiz-live-4", triggerTime: 140 },
  { quizId: "quiz-live-5", triggerTime: 190 },
];

// 当场直播的 pending 答题卡（5 条）
export const streamQuizCards: QuizCard[] = [
  {
    id: "quiz-live-1",
    streamId: "stream-1",
    kolOpinion: "BTC 将在本周突破 $70,000 并建立新的支撑位",
    context: "加密之王根据周线双底形态和交易量分析得出此结论",
    timestamp: 20,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 38).toISOString(),
  },
  {
    id: "quiz-live-2",
    streamId: "stream-1",
    kolOpinion: "ETH 在合并后通缩效应将推动价格突破 $4,000",
    context: "基于链上数据显示 ETH 日销毁量持续大于增发量",
    timestamp: 55,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(),
  },
  {
    id: "quiz-live-3",
    streamId: "stream-1",
    kolOpinion: "SOL 生态 TVL 增长将带动币价回到 $200 以上",
    context: "近一个月 Solana DeFi TVL 增长 40%，DEX 交易量创新高",
    timestamp: 95,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 120).toISOString(),
  },
  {
    id: "quiz-live-4",
    streamId: "stream-1",
    kolOpinion: "BTC 矿工投降信号出现，短期内将迎来反弹",
    context: "哈希率下降 + 矿工钱包大量转出，历史上类似信号后 30 天内平均反弹 25%",
    timestamp: 140,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 168).toISOString(),
  },
  {
    id: "quiz-live-5",
    streamId: "stream-1",
    kolOpinion: "山寨币季节即将到来，BTC.D 将跌破 50%",
    context: "BTC 市值占比连续 3 周下降，资金开始流入中小市值代币",
    timestamp: 190,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 336).toISOString(),
  },
];

// 历史答题记录（已验证/已推翻）
export const mockQuizCards: QuizCard[] = [
  {
    id: "quiz-1",
    streamId: "stream-1",
    kolOpinion: "BTC 将在本周突破 $70,000 并建立新的支撑位",
    context: "加密之王根据周线双底形态和交易量分析得出此结论",
    timestamp: 1200,
    options: ["同意", "不同意", "不确定"],
    result: "pending",
    userAnswer: "同意",
    verifyBy: new Date(Date.now() + 1000 * 60 * 60 * 38).toISOString(), // ~38小时后
  },
  {
    id: "quiz-2",
    streamId: "stream-1",
    kolOpinion: "ETH/BTC 汇率将在下个月反弹至 0.06",
    context: "基于ETH升级后的通缩效应和机构资金流入分析",
    timestamp: 2400,
    options: ["同意", "不同意", "不确定"],
    result: "validated",
    userAnswer: "同意",
    aiAnalysis: "该观点已被验证。ETH/BTC 汇率在分析发布后的 3 周内从 0.052 反弹至 0.061，主要受益于 ETH ETF 审批预期推动。你的判断是正确的！",
    verifiedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: "quiz-3",
    streamId: "stream-3",
    kolOpinion: "SOL 短期内将突破 $200 大关",
    context: "短线之神根据4小时图的上升三角形和资金费率分析",
    timestamp: 600,
    options: ["同意", "不同意", "不确定"],
    result: "debunked",
    userAnswer: "同意",
    aiAnalysis: "该观点未被验证。SOL 在接近 $195 时遭遇强阻力回落至 $172。分析问题在于：忽略了大盘整体偏弱的环境以及链上数据显示的获利抛售压力。建议：在判断个币走势时，也要考虑大盘整体环境。",
    verifiedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];

export const mockSubtitles: AISubtitle[] = [
  {
    id: "sub-1",
    streamId: "stream-1",
    type: "jargon",
    content: "RSI（相对强弱指标）：衡量价格涨跌速度的技术指标，数值 70 以上为超买，30 以下为超卖",
    timestamp: 120,
    confidence: 0.95,
    relatedCoin: "BTC",
  },
  {
    id: "sub-2",
    streamId: "stream-1",
    type: "context",
    content: "BTC 上次触及 $70K 是在 3月15日，随后经历了 12% 的回调至 $61,500",
    timestamp: 300,
    confidence: 0.92,
    relatedCoin: "BTC",
  },
  {
    id: "sub-3",
    streamId: "stream-1",
    type: "sentiment",
    content: "当前市场情绪：恐惧与贪婪指数 72（贪婪），社交媒体 BTC 讨论量较昨日增加 34%",
    timestamp: 480,
    confidence: 0.88,
  },
  {
    id: "sub-4",
    streamId: "stream-1",
    type: "relevance",
    content: "⚡ 这段分析与你关注的 BTC 现货策略直接相关",
    timestamp: 600,
    confidence: 0.97,
    relatedCoin: "BTC",
  },
  {
    id: "sub-5",
    streamId: "stream-1",
    type: "context",
    content: "双顶形态：价格两次触及相同高点后回落的技术形态，通常被视为看跌信号，但需结合成交量确认",
    timestamp: 900,
    confidence: 0.91,
    relatedCoin: "BTC",
  },
  {
    id: "sub-6",
    streamId: "stream-1",
    type: "alert",
    content: "🔔 KOL 正在分析的关键价位 $67,200 距当前价格仅 0.5%",
    timestamp: 1100,
    confidence: 0.94,
    relatedCoin: "BTC",
  },
];

export const mockHeuristicPrompts: HeuristicPrompt[] = [
  {
    id: "hp-1",
    question: "这已经是本周第 3 次看涨观点了。你有考虑过看跌的可能性吗？",
    triggerReason: "用户连续 3 次在答题卡中选择「同意」看涨观点",
    timestamp: 1500,
  },
  {
    id: "hp-2",
    question: "你注意到了吗？这位 KOL 上次对 SOL 的预测并未实现。独立思考很重要。",
    triggerReason: "KOL 近期预测准确率低于 50%",
    timestamp: 2000,
  },
];

export const mockMissedHighlights: MissedHighlight[] = [
  {
    id: "mh-1",
    streamId: "stream-1",
    timestamp: 900,
    title: "关键价位分析",
    description: "加密之王详细分析了 BTC $67,200 的关键支撑位，认为跌破则可能下探 $63,000",
    importance: "high",
    relatedCoin: "BTC",
  },
  {
    id: "mh-2",
    streamId: "stream-1",
    timestamp: 1800,
    title: "ETH 联动分析",
    description: "提到 ETH/BTC 汇率正在形成底部结构，可能是布局 ETH 的好时机",
    importance: "medium",
    relatedCoin: "ETH",
  },
  {
    id: "mh-3",
    streamId: "stream-1",
    timestamp: 2400,
    title: "山寨币轮动预判",
    description: "预测 BTC 稳定后资金将轮动至 SOL 和 SUI 生态",
    importance: "medium",
    relatedCoin: "SOL",
  },
];
