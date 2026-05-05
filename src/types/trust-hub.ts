export type VerificationLevel = "full" | "partial" | "none";
export type PositionSize = "heavy" | "medium" | "light";

export interface ProofOfTrade {
  coin: string;
  action: "buy" | "sell";
  positionSize: PositionSize;
  verifiedAt: string;
  minutesAgo: number;
}

export interface TradeCall {
  id: string;
  coin: string;
  direction: "long" | "short";
  callPrice: number;
  currentPrice: number;
  pnlPercent: number;
  result: "win" | "loss" | "pending";
  calledAt: string;
}

export interface KOLTrustData {
  kolId: string;
  verificationLevel: VerificationLevel;
  trustScore: number;
  seasonLabel: string;
  totalCalls: number;
  winCount: number;
  winRate: number;
  avgROI: number;
  profitLossRatio: number;
  maxDrawdown: number;
  consistencyScore: number;
  recentCalls: TradeCall[];
  latestProof: ProofOfTrade | null;
}
