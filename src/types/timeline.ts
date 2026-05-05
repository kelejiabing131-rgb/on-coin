/** 时间轴 15 分钟区块 */
export interface TimelineBlock {
  id: string;
  streamId: string;
  startTime: number;
  endTime: number;
  timeLabel: string;
  summary: string;
  mentionedCoins: string[];
  sentiment: "bullish" | "bearish" | "neutral";
  engagementScore: number;
}

/** 迎宾追赶卡数据 */
export interface CatchUpData {
  missedMinutes: number;
  summary: string;
  highlightCoins: string[];
  overallSentiment: "bullish" | "bearish" | "neutral";
}

/** ChatPanel Tab */
export type ChatPanelTab = "chat" | "timeline" | "squad";
