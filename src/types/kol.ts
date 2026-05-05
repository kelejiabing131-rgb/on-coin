export interface KOLAnalysisDimension {
  label: string;
  percentage: number;
}

export interface KOLAISummary {
  /** 一句话概括内容风格 */
  oneLiner: string;
  /** 分析维度占比 */
  dimensions: KOLAnalysisDimension[];
  /** 近期常讲话题 */
  recentTopics: string[];
  /** 适合人群 */
  suitableFor: string;
}

export interface KOL {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  focusCoins: string[];
  tradingStyle: string;
  followers: number;
  isLive: boolean;
  isVerified: boolean;
  accuracy: number;
  totalStreams: number;
  tags: string[];
  aiSummary?: KOLAISummary;
}
