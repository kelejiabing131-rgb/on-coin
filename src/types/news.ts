export type NewsCategory = "breaking" | "macro" | "industry" | "regulation";
export type NewsSentiment = "bullish" | "bearish" | "neutral";
export type NewsImpactLevel = "high" | "medium" | "low";

export interface NewsImpact {
  coin: string;
  sentiment: NewsSentiment;
  level: NewsImpactLevel;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: NewsCategory;
  publishedAt: string;
  impacts: NewsImpact[];
  aiAnalysis: string;
  isBreaking?: boolean;
  tags: string[];
}
