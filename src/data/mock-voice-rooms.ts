import type { VoiceRoom, VoiceRoomParticipant, HandRaiseRequest } from "@/types";
import type { ChatMessage } from "@/types";

// ─── 语音厅 ───

export const mockVoiceRooms: VoiceRoom[] = [
  {
    id: "vr-1",
    hostKolId: "kol-1",
    title: "BTC 突破 7 万后怎么看？多空激辩",
    description:
      "加密之王邀请多位交易员一起讨论 BTC 突破关键价位后的走势，欢迎举手提问。",
    status: "live",
    topics: ["BTC", "技术分析", "多空讨论"],
    listenerCount: 1234,
    maxSpeakers: 6,
    startedAt: new Date(Date.now() - 35 * 60000).toISOString(),
  },
  {
    id: "vr-2",
    hostKolId: "kol-5",
    title: "ETH 合约实战：短线进出场时机讨论",
    description:
      "短线之神开放连麦，和大家一起讨论 ETH 合约的进出场策略和仓位管理。",
    status: "live",
    topics: ["ETH", "合约", "短线"],
    listenerCount: 876,
    maxSpeakers: 6,
    startedAt: new Date(Date.now() - 20 * 60000).toISOString(),
  },
  {
    id: "vr-3",
    hostKolId: "kol-3",
    title: "美联储议息夜：实时解读 & AMA",
    description:
      "宏观巨鲸带你实时解读美联储利率决议，开放连麦讨论。",
    status: "upcoming",
    topics: ["宏观", "美联储", "BTC"],
    listenerCount: 0,
    maxSpeakers: 6,
    startedAt: new Date(Date.now() + 180 * 60000).toISOString(),
  },
];

// ─── 参与者 ───

export const mockVoiceRoomParticipants: VoiceRoomParticipant[] = [
  {
    id: "vp-host",
    username: "CryptoKing",
    displayName: "加密之王",
    avatar: "王",
    role: "host",
    isMuted: false,
    isSpeaking: true,
  },
  {
    id: "vp-1",
    username: "ScalpMaster",
    displayName: "短线之神",
    avatar: "短",
    role: "speaker",
    isMuted: false,
    isSpeaking: false,
  },
  {
    id: "vp-2",
    username: "OnChainSage",
    displayName: "链上智者",
    avatar: "链",
    role: "speaker",
    isMuted: true,
    isSpeaking: false,
  },
  {
    id: "vp-3",
    username: "DeFiMaster",
    displayName: "DeFi 大师",
    avatar: "D",
    role: "speaker",
    isMuted: false,
    isSpeaking: false,
  },
];

// ─── 举手请求 ───

export const mockHandRaises: HandRaiseRequest[] = [
  {
    id: "hr-1",
    userId: "u-raise-1",
    username: "比特币信仰者",
    displayName: "比特币信仰者",
    avatar: "信",
    timestamp: new Date(Date.now() - 30000).toISOString(),
  },
  {
    id: "hr-2",
    userId: "u-raise-2",
    username: "合约新手",
    displayName: "合约新手",
    avatar: "新",
    timestamp: new Date(Date.now() - 15000).toISOString(),
  },
];

// ─── 语音厅聊天 ───

export const mockVoiceRoomChat: ChatMessage[] = [
  {
    id: "vr-msg-1",
    streamId: "vr-1",
    userId: "u1",
    username: "比特币信仰者",
    avatar: "",
    content: "今天这个话题太好了，终于有人深度聊多空了",
    type: "text",
    timestamp: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: "vr-msg-2",
    streamId: "vr-1",
    userId: "u2",
    username: "合约战神",
    avatar: "",
    content: "我觉得短期还是偏多，但要注意回调风险",
    type: "text",
    timestamp: new Date(Date.now() - 280000).toISOString(),
  },
  {
    id: "vr-msg-3",
    streamId: "vr-1",
    userId: "u3",
    username: "新手小白",
    avatar: "",
    content: "请问可以举手提问吗？想问一下止损怎么设",
    type: "text",
    timestamp: new Date(Date.now() - 260000).toISOString(),
  },
  {
    id: "vr-msg-4",
    streamId: "vr-1",
    userId: "u4",
    username: "DeFi农民",
    avatar: "",
    content: "链上数据看起来资金在持续流入",
    type: "text",
    timestamp: new Date(Date.now() - 240000).toISOString(),
  },
  {
    id: "vr-msg-5",
    streamId: "vr-1",
    userId: "u5",
    username: "量化大佬",
    avatar: "",
    content: "短线之神说得对，15 分钟级别确实有背离信号",
    type: "text",
    timestamp: new Date(Date.now() - 220000).toISOString(),
  },
  {
    id: "vr-msg-6",
    streamId: "vr-1",
    userId: "u6",
    username: "稳健投资",
    avatar: "",
    content: "现货党继续拿着，不动如山",
    type: "text",
    timestamp: new Date(Date.now() - 200000).toISOString(),
  },
];

const voiceChatPool = [
  "说得太好了",
  "同意这个观点",
  "请问接下来看什么价位？",
  "能不能聊聊 ETH？",
  "举手了，希望能上麦",
  "这个分析很有深度",
  "多头加油",
  "空头别慌",
  "感谢分享",
  "学到了",
  "支撑位在哪里？",
  "仓位管理很重要",
  "现在适合开多还是开空？",
  "等等我做个笔记",
  "周线级别怎么看？",
  "量能在变化",
  "宏观面最近有什么利好？",
  "这波行情还能持续多久？",
  "感觉要变盘了",
  "大佬讲得清楚",
];

const voiceUsernames = [
  "比特币信仰者",
  "合约战神",
  "新手小白",
  "DeFi农民",
  "链上追踪者",
  "量化大佬",
  "稳健投资",
  "加密新生",
  "技术派",
  "波段选手",
];

export function generateVoiceRoomChat(roomId: string): ChatMessage {
  const idx = Math.floor(Math.random() * voiceChatPool.length);
  const uIdx = Math.floor(Math.random() * voiceUsernames.length);
  return {
    id: `vr-msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    streamId: roomId,
    userId: `u-${uIdx}`,
    username: voiceUsernames[uIdx],
    avatar: "",
    content: voiceChatPool[idx],
    type: "text",
    timestamp: new Date().toISOString(),
  };
}
