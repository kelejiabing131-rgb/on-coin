import type { TimelineBlock, CatchUpData } from "@/types/timeline";

export const mockTimelineBlocks: TimelineBlock[] = [
  {
    id: "tb-1",
    streamId: "stream-1",
    startTime: 0,
    endTime: 900,
    timeLabel: "00:00 – 00:15",
    summary: "开场回顾 BTC 周线走势，确认 $67K 关键支撑位有效",
    mentionedCoins: ["BTC"],
    sentiment: "bullish",
    engagementScore: 78,
  },
  {
    id: "tb-2",
    streamId: "stream-1",
    startTime: 900,
    endTime: 1800,
    timeLabel: "00:15 – 00:30",
    summary: "拆解双顶形态与 RSI 顶背离信号，预测短期回调 5-8%",
    mentionedCoins: ["BTC"],
    sentiment: "bearish",
    engagementScore: 92,
  },
  {
    id: "tb-3",
    streamId: "stream-1",
    startTime: 1800,
    endTime: 2700,
    timeLabel: "00:30 – 00:45",
    summary: "转向 ETH/BTC 汇率分析，看好 L2 生态带动山寨币轮动",
    mentionedCoins: ["ETH", "SOL", "ARB"],
    sentiment: "bullish",
    engagementScore: 85,
  },
];

export const mockCatchUpData: CatchUpData = {
  missedMinutes: 30,
  summary:
    "主播详细分析了 BTC 周线形态，确认 $67K 为关键支撑位。随后拆解了双顶形态与 RSI 顶背离信号，认为短期可能回调 5-8%，但中期维持看涨。目前正在讨论山寨币轮动。",
  highlightCoins: ["BTC", "ETH"],
  overallSentiment: "bullish",
};
