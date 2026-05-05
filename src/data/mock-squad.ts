export interface SquadMember {
  id: string;
  name: string;
  avatar: string;
  matchReason: string; // AI 匹配理由
}

export interface SquadMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
  type: "text" | "ai_bartender";
}

export const mockSquadMembers: SquadMember[] = [
  { id: "me", name: "我", avatar: "我", matchReason: "" },
  { id: "sq-1", name: "CryptoTrader_小明", avatar: "M", matchReason: "同样关注 BTC 技术分析" },
  { id: "sq-2", name: "比特信徒", avatar: "比", matchReason: "风险偏好相似" },
  { id: "sq-3", name: "链上侦探", avatar: "链", matchReason: "都喜欢链上数据分析" },
  { id: "sq-4", name: "空军指挥官", avatar: "空", matchReason: "观点互补，激发讨论" },
  { id: "sq-5", name: "量化新手", avatar: "量", matchReason: "学习阶段相近" },
  { id: "sq-6", name: "ETH小王子", avatar: "E", matchReason: "关注 ETH 生态" },
  { id: "sq-7", name: "佛系持币人", avatar: "佛", matchReason: "长线投资偏好一致" },
  { id: "sq-8", name: "DeFi农民", avatar: "农", matchReason: "都关注 DeFi 赛道" },
];

// 小队聊天消息（含 AI 调酒师）
export const mockSquadMessages: SquadMessage[] = [
  {
    id: "sqm-1",
    senderId: "ai-bartender",
    senderName: "AI 调酒师",
    senderAvatar: "🍸",
    content: "欢迎来到今日小队！你们 9 人都在关注 BTC 走势，不过观点可能不太一样哦。先来聊聊：你们觉得今天加密之王会看多还是看空？",
    timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    isOwn: false,
    type: "ai_bartender",
  },
  {
    id: "sqm-2",
    senderId: "sq-1",
    senderName: "CryptoTrader_小明",
    senderAvatar: "M",
    content: "肯定看多啊，周线双底已经确认了",
    timestamp: new Date(Date.now() - 1000 * 60 * 7).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-3",
    senderId: "sq-4",
    senderName: "空军指挥官",
    senderAvatar: "空",
    content: "我觉得不一定，成交量跟不上，可能是假突破",
    timestamp: new Date(Date.now() - 1000 * 60 * 6.5).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-4",
    senderId: "me",
    senderName: "我",
    senderAvatar: "我",
    content: "我偏看多，但要看 $67,200 能不能守住",
    timestamp: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
    isOwn: true,
    type: "text",
  },
  {
    id: "sqm-5",
    senderId: "sq-3",
    senderName: "链上侦探",
    senderAvatar: "链",
    content: "链上数据显示大户在囤币，这是个好信号",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-6",
    senderId: "ai-bartender",
    senderName: "AI 调酒师",
    senderAvatar: "🍸",
    content: "💡 有趣的分歧！小明和链上侦探看多，空军指挥官看空。空军同学，除了成交量以外还有什么看空理由吗？多空对决才有意思～",
    timestamp: new Date(Date.now() - 1000 * 60 * 4.5).toISOString(),
    isOwn: false,
    type: "ai_bartender",
  },
  {
    id: "sqm-7",
    senderId: "sq-4",
    senderName: "空军指挥官",
    senderAvatar: "空",
    content: "CPI 数据明天出，如果高于预期就是利空。而且 RSI 已经接近超买了",
    timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-8",
    senderId: "sq-2",
    senderName: "比特信徒",
    senderAvatar: "比",
    content: "说到 CPI，我感觉市场已经提前消化了利空预期",
    timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-9",
    senderId: "sq-5",
    senderName: "量化新手",
    senderAvatar: "量",
    content: "请问 CPI 是什么？对币价影响大吗？",
    timestamp: new Date(Date.now() - 1000 * 60 * 2.5).toISOString(),
    isOwn: false,
    type: "text",
  },
  {
    id: "sqm-10",
    senderId: "ai-bartender",
    senderName: "AI 调酒师",
    senderAvatar: "🍸",
    content: "📚 量化新手问了个好问题！CPI 是消费者价格指数，衡量通胀水平。CPI 高 → 美联储可能加息 → 利空加密市场。明天的数据预期 3.2%，如果实际高于这个数字就可能引发抛售。大家可以明天一起来验证！",
    timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    isOwn: false,
    type: "ai_bartender",
  },
];
