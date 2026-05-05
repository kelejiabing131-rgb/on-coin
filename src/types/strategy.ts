export type StrategyType =
  | "macd_cross"
  | "rsi_oversold"
  | "ema_breakout"
  | "bollinger_squeeze";

export interface DetectedStrategy {
  id: string;
  type: StrategyType;
  label: string;
  description: string;
  detectedAt: number; // 直播秒数
  suggestedCoin: string;
}

/** 回测沙盒使用的模拟参数 */
export interface BacktestConfig {
  timeframe: string;        // K线周期，如 "1H"、"4H"、"1D"
  dataSource: string;       // 数据源，如 "Binance 现货"
  initialCapital: number;   // 模拟初始资金 (USDT)
  positionSize: number;     // 每笔仓位占比 (%)
  stopLoss: number;         // 止损百分比 (负数)
  takeProfit: number;       // 止盈百分比
  leverage: number;         // 杠杆倍数，1 = 无杠杆
  fee: number;              // 手续费率 (%)
  slippage: number;         // 模拟滑点 (%)
  entryCondition: string;   // 入场条件（文字描述）
  exitCondition: string;    // 出场条件（文字描述）
}

export interface BacktestResult {
  id: string;
  strategyId: string;
  strategyLabel: string;
  coin: string;
  period: string;
  winRate: number;
  pnlRatio: number;
  totalTrades: number;
  maxDrawdown: number;
  avgReturn: number;
  kolName: string;
  createdAt: string;
  config: BacktestConfig;
}
