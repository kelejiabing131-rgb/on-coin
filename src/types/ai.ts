export interface AISubtitle {
  id: string;
  streamId: string;
  type: "jargon" | "context" | "sentiment" | "relevance" | "alert";
  content: string;
  timestamp: number;
  confidence: number;
  relatedCoin?: string;
}

export interface QuizCard {
  id: string;
  streamId: string;
  kolOpinion: string;
  context: string;
  timestamp: number;
  options: string[];
  userAnswer?: string;
  result?: "validated" | "debunked" | "pending";
  aiAnalysis?: string;
  verifiedAt?: string;
  verifyBy?: string; // 预计验证时间 ISO string
}

export interface HeuristicPrompt {
  id: string;
  question: string;
  triggerReason: string;
  timestamp: number;
}

export interface KOLIntro {
  kolId: string;
  focusCoins: string[];
  tradingStyle: string;
  recentAccuracy: number;
  personality: string;
  bestFor: string;
  summary: string;
  matchScore: number;
}

export interface MissedHighlight {
  id: string;
  streamId: string;
  timestamp: number;
  title: string;
  description: string;
  importance: "high" | "medium" | "low";
  relatedCoin?: string;
}
