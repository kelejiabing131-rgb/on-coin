export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  role: "viewer" | "kol";
  createdAt: string;
}

export interface UserPreferences {
  userId: string;
  favoriteCoins: string[];
  tradingStyle: "spot" | "futures" | "both";
  timeframe: "scalp" | "swing" | "longterm" | "mixed";
  experienceLevel: "beginner" | "intermediate" | "advanced";
  interests: string[];
  riskTolerance: "conservative" | "moderate" | "aggressive";
}

export interface CognitiveProfile {
  userId: string;
  weekOf: string;
  dimensions: {
    logic: number;
    emotion: number;
    macro: number;
    technical: number;
    contrarian: number;
    momentum: number;
  };
  summary: string;
  recommendations: string[];
  quizAccuracy: number;
  totalQuizzes: number;
  previousWeek?: CognitiveProfile["dimensions"];
}
