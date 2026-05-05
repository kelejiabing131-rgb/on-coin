export interface Stream {
  id: string;
  kolId: string;
  title: string;
  description: string;
  status: "live" | "upcoming" | "ended";
  thumbnailUrl: string;
  streamUrl: string;
  viewerCount: number;
  startedAt: string;
  endedAt?: string;
  tags: string[];
  language: string;
}

export interface StreamAnalytics {
  streamId: string;
  peakViewers: number;
  averageViewers: number;
  totalMessages: number;
  timeline: TimelineEvent[];
  contentSegments: ContentSegment[];
  viewerRetention: RetentionPoint[];
}

export interface TimelineEvent {
  timestamp: number;
  type: "topic_change" | "viewer_spike" | "viewer_drop" | "high_engagement";
  description: string;
  viewerCount: number;
}

export interface ContentSegment {
  startTime: number;
  endTime: number;
  topic: string;
  sentiment: "bullish" | "bearish" | "neutral";
  engagementScore: number;
}

export interface RetentionPoint {
  minute: number;
  percentage: number;
}
