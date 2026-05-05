export interface ChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  type: "text" | "emoji" | "gift" | "system" | "ai_term" | "ai_strategy";
  timestamp: string;
  /** AI 术语卡片专用字段 */
  termKey?: string;
  termLabel?: string;
  termExplanation?: string;
  termStatus?: "asking" | "known" | "explained";
  /** AI 策略捕捉专用字段 */
  strategyId?: string;
  strategyLabel?: string;
  strategyDescription?: string;
  strategyCoin?: string;
  strategyStatus?: "detecting" | "ready" | "backtesting" | "completed";
  /** 礼物消息字段 */
  giftId?: string;
  giftName?: string;
  giftIcon?: string;
  giftPrice?: number;
  giftColor?: string;
  giftTier?: import("./gift").GiftTier;
}

export interface DanmakuMessage {
  id: string;
  text: string;
  type: "user" | "ai";
  color?: string;
  timestamp: number;
  lane?: number;
}
