export type SentimentDirection = "极度看多" | "看多" | "中性" | "看空" | "极度看空";

export interface SentimentDistribution {
  bullish: number;
  bearish: number;
  neutral: number;
}

export interface ConsensusGauge {
  coinSymbol: string;
  /** 0 (极度看空) ~ 100 (极度看多), 50 = 中性 */
  score: number;
  direction: SentimentDirection;
  distribution: SentimentDistribution;
  kolCount: number;
  timeWindow: string;
  scoreDelta: number;
}

export interface RationaleCategory {
  label: string;
  percentage: number;
  sentiment: "bullish" | "bearish";
}

export interface RationaleDistribution {
  coinSymbol: string;
  bullishRationales: RationaleCategory[];
  bearishRationales: RationaleCategory[];
}

export interface DivergencePoint {
  id: string;
  coinSymbol: string;
  type: "support_resistance" | "event" | "indicator" | "macro";
  title: string;
  description: string;
  bullishKOLs: { name: string; argument: string }[];
  bearishKOLs: { name: string; argument: string }[];
  heatScore: number;
  updatedAt: string;
}

export interface CoinConsensusData {
  gauge: ConsensusGauge;
  rationale: RationaleDistribution;
  divergences: DivergencePoint[];
}

export type ConsensusMapData = Record<string, CoinConsensusData>;
