import type { DetectedStrategy, BacktestResult, BacktestConfig, StrategyType } from "@/types/strategy";

/** 沙盒可选策略模板 */
export const strategyTemplates: {
  type: StrategyType;
  label: string;
  description: string;
  aiRecommended: Partial<BacktestConfig>;
  entryCondition: string;
  exitCondition: string;
}[] = [
  {
    type: "macd_cross",
    label: "MACD 金叉/死叉",
    description: "当 MACD 线上穿信号线时做多，下穿时做空。适合趋势行情。",
    aiRecommended: { timeframe: "4H", stopLoss: -5, takeProfit: 12, positionSize: 10, leverage: 1 },
    entryCondition: "MACD 线上穿信号线（金叉）",
    exitCondition: "MACD 线下穿信号线（死叉），或触及止盈/止损线",
  },
  {
    type: "rsi_oversold",
    label: "RSI 超卖反弹",
    description: "当 RSI 跌入超卖区（<30）后回升时买入，适合震荡行情。",
    aiRecommended: { timeframe: "1H", stopLoss: -4, takeProfit: 10, positionSize: 15, leverage: 1 },
    entryCondition: "RSI < 30 进入超卖区后回升突破 30",
    exitCondition: "RSI 回升至 55 以上，或触及止盈/止损线",
  },
  {
    type: "ema_breakout",
    label: "EMA 均线突破",
    description: "短期 EMA 上穿长期 EMA 时做多，经典趋势跟踪策略。",
    aiRecommended: { timeframe: "1H", stopLoss: -3, takeProfit: 8, positionSize: 8, leverage: 1 },
    entryCondition: "EMA 21 上穿 EMA 55 + 收盘价站上两条均线",
    exitCondition: "EMA 21 下穿 EMA 55，或触及止盈/止损线",
  },
  {
    type: "bollinger_squeeze",
    label: "布林带收窄突破",
    description: "布林带收窄后价格突破上轨，捕捉波动率扩张行情。",
    aiRecommended: { timeframe: "4H", stopLoss: -6, takeProfit: 15, positionSize: 12, leverage: 1 },
    entryCondition: "布林带宽度达到 20 周期最低值 + 价格突破上轨",
    exitCondition: "价格跌破布林带中轨，或触及止盈/止损线",
  },
];

/** 沙盒可选币种 */
export const sandboxCoins = ["BTC", "ETH", "SOL", "SUI", "LINK", "UNI", "ARB"];

/** 模拟回测结果生成（基于用户参数，确定性伪随机） */
export function generateMockBacktest(
  strategyType: StrategyType,
  coin: string,
  period: string,
  config: BacktestConfig
): BacktestResult {
  // 用参数生成确定性的伪随机数
  const seed = (config.stopLoss * -7 + config.takeProfit * 3 + config.positionSize * 2 + config.leverage * 11) % 100;

  // 基础胜率受策略和参数影响
  const baseWinRates: Record<StrategyType, number> = {
    macd_cross: 60, rsi_oversold: 65, ema_breakout: 55, bollinger_squeeze: 62,
  };
  let winRate = baseWinRates[strategyType] + (seed % 15) - 5;
  // 杠杆越高、止损越宽，胜率越不稳定
  if (config.leverage > 2) winRate -= 8;
  if (config.stopLoss < -10) winRate -= 5;
  winRate = Math.max(30, Math.min(85, Math.round(winRate)));

  const pnlRatio = +(config.takeProfit / Math.abs(config.stopLoss) * (winRate / 70)).toFixed(1);
  const totalTrades = Math.max(3, Math.round(12 + (seed % 20) - 8));
  const maxDrawdown = +(config.stopLoss * config.leverage * (1 + (seed % 30) / 100)).toFixed(1);
  const avgReturn = +((winRate / 100 * config.takeProfit - (1 - winRate / 100) * Math.abs(config.stopLoss)) * (config.leverage > 1 ? 0.8 : 1)).toFixed(1);

  const template = strategyTemplates.find((t) => t.type === strategyType)!;

  return {
    id: `bt-sandbox-${Date.now()}`,
    strategyId: `sandbox-${strategyType}`,
    strategyLabel: template.label,
    coin,
    period,
    winRate,
    pnlRatio,
    totalTrades,
    maxDrawdown,
    avgReturn,
    kolName: "自定义沙盒",
    createdAt: new Date().toISOString(),
    config,
  };
}

/** 策略检测时间表 — 类似 streamTermSchedule 模式 */
export const strategySchedule: { strategyId: string; delayMs: number }[] = [
  { strategyId: "macd-cross-1", delayMs: 25000 },
];

/** 预置的可检测策略 */
export const mockStrategies: Record<string, DetectedStrategy> = {
  "macd-cross-1": {
    id: "macd-cross-1",
    type: "macd_cross",
    label: "MACD 跨周期金叉",
    description:
      "KOL 提到 SOL 4小时级别 MACD 即将金叉，配合日线级别趋势向上，形成跨周期共振信号。这是一种经典的趋势确认策略。",
    detectedAt: 25,
    suggestedCoin: "SOL",
  },
  "rsi-oversold-1": {
    id: "rsi-oversold-1",
    type: "rsi_oversold",
    label: "RSI 超卖反弹",
    description:
      "ETH 的 1 小时 RSI 跌至 22，进入极度超卖区间，同时成交量出现放大迹象，可能出现短线反弹。",
    detectedAt: 60,
    suggestedCoin: "ETH",
  },
};

/** 预制回测结果 — 对应 mockStrategies */
export const mockBacktestResults: Record<string, BacktestResult> = {
  "macd-cross-1": {
    id: "bt-1",
    strategyId: "macd-cross-1",
    strategyLabel: "MACD 跨周期金叉",
    coin: "SOL",
    period: "过去 30 天",
    winRate: 62,
    pnlRatio: 1.8,
    totalTrades: 13,
    maxDrawdown: -18.5,
    avgReturn: 4.2,
    kolName: "加密之王",
    createdAt: "2026-02-27T09:15:00Z",
    config: {
      timeframe: "4H",
      dataSource: "Binance 现货",
      initialCapital: 10000,
      positionSize: 10,
      stopLoss: -5,
      takeProfit: 12,
      leverage: 1,
      fee: 0.1,
      slippage: 0.05,
      entryCondition: "4H MACD 金叉 + 日线 MACD 在零轴上方（趋势向上）",
      exitCondition: "触及止盈/止损线，或 4H MACD 死叉",
    },
  },
  "rsi-oversold-1": {
    id: "bt-2",
    strategyId: "rsi-oversold-1",
    strategyLabel: "RSI 超卖反弹",
    coin: "ETH",
    period: "过去 30 天",
    winRate: 71,
    pnlRatio: 2.3,
    totalTrades: 7,
    maxDrawdown: -12.1,
    avgReturn: 6.8,
    kolName: "DeFi 大师",
    createdAt: "2026-02-26T14:30:00Z",
    config: {
      timeframe: "1H",
      dataSource: "Binance 现货",
      initialCapital: 10000,
      positionSize: 15,
      stopLoss: -4,
      takeProfit: 10,
      leverage: 1,
      fee: 0.1,
      slippage: 0.05,
      entryCondition: "1H RSI < 25 且成交量 > 20 周期均值 1.5 倍",
      exitCondition: "RSI 回升至 50 以上，或触及止盈/止损线",
    },
  },
};

/** 用户历史回测记录 — profile/backtest-history 用 */
export const mockBacktestHistory: BacktestResult[] = [
  mockBacktestResults["macd-cross-1"],
  mockBacktestResults["rsi-oversold-1"],
  {
    id: "bt-3",
    strategyId: "ema-breakout-1",
    strategyLabel: "EMA 21/55 突破",
    coin: "BTC",
    period: "过去 30 天",
    winRate: 58,
    pnlRatio: 1.5,
    totalTrades: 19,
    maxDrawdown: -22.3,
    avgReturn: 3.1,
    kolName: "短线之神",
    createdAt: "2026-02-25T10:00:00Z",
    config: {
      timeframe: "1H",
      dataSource: "Binance 现货",
      initialCapital: 10000,
      positionSize: 8,
      stopLoss: -3,
      takeProfit: 8,
      leverage: 2,
      fee: 0.1,
      slippage: 0.03,
      entryCondition: "EMA 21 上穿 EMA 55 + 收盘价站上两条均线",
      exitCondition: "EMA 21 下穿 EMA 55，或触及止盈/止损线",
    },
  },
  {
    id: "bt-4",
    strategyId: "bollinger-squeeze-1",
    strategyLabel: "布林带收窄突破",
    coin: "SUI",
    period: "过去 14 天",
    winRate: 75,
    pnlRatio: 2.8,
    totalTrades: 4,
    maxDrawdown: -8.7,
    avgReturn: 9.4,
    kolName: "山寨猎手",
    createdAt: "2026-02-23T16:45:00Z",
    config: {
      timeframe: "4H",
      dataSource: "OKX 现货",
      initialCapital: 5000,
      positionSize: 20,
      stopLoss: -6,
      takeProfit: 15,
      leverage: 1,
      fee: 0.08,
      slippage: 0.1,
      entryCondition: "布林带宽度 < 20 周期最低值 + 价格突破上轨",
      exitCondition: "价格跌破布林带中轨，或触及止盈/止损线",
    },
  },
  {
    id: "bt-5",
    strategyId: "rsi-oversold-2",
    strategyLabel: "RSI 超卖反弹",
    coin: "LINK",
    period: "过去 30 天",
    winRate: 44,
    pnlRatio: 0.9,
    totalTrades: 9,
    maxDrawdown: -31.2,
    avgReturn: -2.1,
    kolName: "宏观巨鲸",
    createdAt: "2026-02-20T08:20:00Z",
    config: {
      timeframe: "1H",
      dataSource: "Binance 现货",
      initialCapital: 10000,
      positionSize: 12,
      stopLoss: -8,
      takeProfit: 10,
      leverage: 3,
      fee: 0.1,
      slippage: 0.05,
      entryCondition: "1H RSI < 30 进入超卖区",
      exitCondition: "RSI 回升至 55，或触及止盈/止损线",
    },
  },
];
