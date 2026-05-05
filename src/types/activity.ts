// ─── 预测市场类型（Polymarket 风格）───

export type PredictionCategory = "crypto" | "finance" | "meme" | "trending";

export interface PredictionOption {
  id: string;
  label: string;
  percentage: number;
  color?: string; // 按钮强调色
}

export interface PredictionKOL {
  kolId: string;
  name: string;
  avatar: string;
  choiceOptionId: string; // 选的哪个选项
}

export interface PredictionEvent {
  id: string;
  category: PredictionCategory;
  question: string;
  description?: string; // 详情页的详细说明
  icon: string; // emoji
  options: PredictionOption[];
  status: "active" | "settled" | "upcoming";
  deadline: string;
  settleTime: string;
  totalParticipants: number;
  volume: number; // 参与量（钻石）
  resultOptionId?: string; // 获胜选项 id（仅 settled）
  aiReason: string;
  kols?: PredictionKOL[];
  featured?: boolean; // 首页置顶高亮
  createdAt: string;
}

export interface PredictionLeaderboard {
  rank: number;
  userId: string;
  username: string;
  avatar: string;
  correctCount: number;
  totalCount: number;
  winRate: number;
  earned: number;
  streak: number;
}

export interface KOLLeaderboard {
  rank: number;
  kolId: string;
  name: string;
  avatar: string;
  isVerified: boolean;
  correctCount: number;
  totalCount: number;
  winRate: number;
  focusCoins: string[];
  streak: number;
}
