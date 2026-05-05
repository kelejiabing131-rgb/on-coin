// Energy Ball 动画状态
export type BallAnimState = "breathing" | "content_ready" | "quiz_ready";

// 功能窗口类型
export type EnergyBallFunction = "ai_chat" | "kline" | "sandbox" | "settings";

// AI 问答消息
export interface AIQAMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
}

// K 线蜡烛数据
export interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

// KOL 价格标注
export interface KOLAnnotation {
  price: number;
  label: string;
  type: "support" | "resistance" | "target";
}

// 沙盒模拟持仓
export interface SandboxPosition {
  coin: string;
  direction: "long" | "short";
  entryPrice: number;
  size: number;
  openedAt: string;
}

// 拖拽位置
export interface DragPosition {
  x: number;
  y: number;
}
