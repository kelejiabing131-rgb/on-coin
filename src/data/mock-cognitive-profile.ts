import { CognitiveProfile } from "@/types";

export const mockCognitiveProfile: CognitiveProfile = {
  userId: "current-user",
  weekOf: "2024-03-18",
  dimensions: {
    logic: 72,
    emotion: 45,
    macro: 58,
    technical: 81,
    contrarian: 35,
    momentum: 67,
  },
  summary:
    "你本周的交易认知以技术分析为主导，逻辑性较强，但倾向于跟随趋势而非逆势思考。情绪化程度中等偏低，说明你在做决策时相对理性。建议多关注宏观层面的信息，培养逆向思维能力。",
  recommendations: [
    "尝试在看涨观点中主动寻找反面论据",
    "增加对宏观经济数据（CPI、就业数据）的关注",
    "在做交易决策前，给自己5分钟的冷静期",
    "尝试记录每笔交易的情绪状态",
  ],
  quizAccuracy: 64,
  totalQuizzes: 28,
  previousWeek: {
    logic: 65,
    emotion: 52,
    macro: 48,
    technical: 78,
    contrarian: 30,
    momentum: 71,
  },
};

export const mockWeeklyProfiles: CognitiveProfile[] = [
  mockCognitiveProfile,
  {
    userId: "current-user",
    weekOf: "2024-03-11",
    dimensions: {
      logic: 65,
      emotion: 52,
      macro: 48,
      technical: 78,
      contrarian: 30,
      momentum: 71,
    },
    summary: "上周你的情绪化交易有所增加，尤其是在BTC快速下跌期间。技术分析能力保持稳定。",
    recommendations: ["减少在市场剧烈波动时的交易频率", "设置严格的止损纪律"],
    quizAccuracy: 57,
    totalQuizzes: 23,
  },
  {
    userId: "current-user",
    weekOf: "2024-03-04",
    dimensions: {
      logic: 68,
      emotion: 48,
      macro: 52,
      technical: 75,
      contrarian: 28,
      momentum: 74,
    },
    summary: "你正在建立良好的分析框架，宏观意识有所提升。继续保持！",
    recommendations: ["开始关注链上数据指标", "尝试多时间框架分析"],
    quizAccuracy: 61,
    totalQuizzes: 19,
  },
];
