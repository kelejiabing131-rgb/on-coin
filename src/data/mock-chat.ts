import { ChatMessage } from "@/types";

export const mockChatMessages: ChatMessage[] = [
  { id: "msg-1", streamId: "stream-1", userId: "u1", username: "比特币信仰者", avatar: "", content: "老师说的对，$70K 确实是关键支撑位", type: "text", timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: "msg-2", streamId: "stream-1", userId: "u2", username: "新手小白", avatar: "", content: "请问RSI是什么意思？", type: "text", timestamp: new Date(Date.now() - 280000).toISOString() },
  { id: "msg-3", streamId: "stream-1", userId: "u3", username: "合约战神", avatar: "", content: "已经开多了 🚀", type: "text", timestamp: new Date(Date.now() - 260000).toISOString() },
  { id: "msg-4", streamId: "stream-1", userId: "u4", username: "稳健投资", avatar: "", content: "现货党表示在等回调", type: "text", timestamp: new Date(Date.now() - 240000).toISOString() },
  { id: "msg-5", streamId: "stream-1", userId: "u5", username: "链上数据迷", avatar: "", content: "链上数据显示交易所BTC净流出在增加", type: "text", timestamp: new Date(Date.now() - 220000).toISOString() },
  { id: "msg-6", streamId: "stream-1", userId: "u6", username: "DeFi农民", avatar: "", content: "ETH什么时候分析？", type: "text", timestamp: new Date(Date.now() - 200000).toISOString() },
  { id: "msg-7", streamId: "stream-1", userId: "u7", username: "加密新生", avatar: "", content: "这个画线方法太实用了，学到了", type: "text", timestamp: new Date(Date.now() - 180000).toISOString() },
  { id: "msg-8", streamId: "stream-1", userId: "u8", username: "量化大佬", avatar: "", content: "从量价关系来看，目前多头力量确实在增强", type: "text", timestamp: new Date(Date.now() - 160000).toISOString() },
  { id: "msg-9", streamId: "stream-1", userId: "u1", username: "比特币信仰者", avatar: "", content: "减半行情还没结束！", type: "text", timestamp: new Date(Date.now() - 140000).toISOString() },
  { id: "msg-10", streamId: "stream-1", userId: "u9", username: "跟单小王子", avatar: "", content: "老师喊单准确率真的高", type: "text", timestamp: new Date(Date.now() - 120000).toISOString() },
];

const chatPool = [
  "这个分析太到位了",
  "学到了 📝",
  "老师讲的很清楚",
  "请问止损设在哪里？",
  "BTC永远的神",
  "感谢分享",
  "下一个目标价位是多少？",
  "这波行情能持续多久？",
  "现在入场还来得及吗",
  "经典支撑阻力分析",
  "已经截图保存了",
  "牛市还在继续吗？",
  "空头要小心了",
  "宏观面利好啊",
  "ETH也快到关键位了",
  "这个形态好经典",
  "量能在放大",
  "多空比怎么看？",
  "跟老师学了很多",
  "感恩",
];

const usernames = ["比特币信仰者", "合约战神", "新手小白", "DeFi农民", "链上追踪者", "量化大佬", "稳健投资", "加密新生", "跟单小王子", "技术派"];

export function generateRandomChat(streamId: string): ChatMessage {
  const idx = Math.floor(Math.random() * chatPool.length);
  const uIdx = Math.floor(Math.random() * usernames.length);
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    streamId,
    userId: `u-${uIdx}`,
    username: usernames[uIdx],
    avatar: "",
    content: chatPool[idx],
    type: "text",
    timestamp: new Date().toISOString(),
  };
}
