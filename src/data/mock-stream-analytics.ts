import { StreamAnalytics } from "@/types";

export const mockStreamAnalytics: StreamAnalytics = {
  streamId: "stream-1",
  peakViewers: 4521,
  averageViewers: 2876,
  totalMessages: 1245,
  timeline: [
    { timestamp: 0, type: "topic_change", description: "开场：BTC 周线回顾", viewerCount: 1200 },
    { timestamp: 300, type: "viewer_spike", description: "提到关键价位 $67,200", viewerCount: 2100 },
    { timestamp: 600, type: "high_engagement", description: "RSI 分析引发讨论热潮", viewerCount: 2800 },
    { timestamp: 900, type: "topic_change", description: "双顶形态分析", viewerCount: 3200 },
    { timestamp: 1200, type: "viewer_spike", description: "预测 BTC 突破 $70K", viewerCount: 4521 },
    { timestamp: 1500, type: "viewer_drop", description: "切换到 ETH 分析", viewerCount: 3100 },
    { timestamp: 1800, type: "topic_change", description: "ETH/BTC 汇率分析", viewerCount: 2900 },
    { timestamp: 2100, type: "high_engagement", description: "山寨币轮动预判", viewerCount: 3400 },
    { timestamp: 2400, type: "viewer_drop", description: "Q&A 环节开始", viewerCount: 2300 },
    { timestamp: 2700, type: "topic_change", description: "总结和操作建议", viewerCount: 2100 },
  ],
  contentSegments: [
    { startTime: 0, endTime: 600, topic: "BTC 周线技术分析", sentiment: "bullish", engagementScore: 78 },
    { startTime: 600, endTime: 1200, topic: "关键价位和形态分析", sentiment: "neutral", engagementScore: 92 },
    { startTime: 1200, endTime: 1800, topic: "BTC 价格预测", sentiment: "bullish", engagementScore: 95 },
    { startTime: 1800, endTime: 2400, topic: "ETH 和山寨币分析", sentiment: "bullish", engagementScore: 71 },
    { startTime: 2400, endTime: 2700, topic: "问答和总结", sentiment: "neutral", engagementScore: 58 },
  ],
  viewerRetention: [
    { minute: 0, percentage: 100 },
    { minute: 5, percentage: 92 },
    { minute: 10, percentage: 88 },
    { minute: 15, percentage: 95 },
    { minute: 20, percentage: 100 },
    { minute: 25, percentage: 85 },
    { minute: 30, percentage: 78 },
    { minute: 35, percentage: 82 },
    { minute: 40, percentage: 65 },
    { minute: 45, percentage: 58 },
  ],
};
