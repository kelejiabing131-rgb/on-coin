import type { Gift } from "@/types/gift";
import type { ChatMessage } from "@/types/chat";

// ─── 礼物定义 ───

export const gifts: Gift[] = [
  {
    id: "btc-coin",
    name: "BTC 金币",
    nameEn: "BTC Coin",
    icon: "₿",
    price: 1,
    tier: "small",
    color: "#F7931A",
    description: "支持一枚比特币金币",
  },
  {
    id: "doge-coin",
    name: "DOGE 柴犬币",
    nameEn: "DOGE Coin",
    icon: "Ð",
    price: 2,
    tier: "small",
    color: "#C2A633",
    description: "一枚欢乐的柴犬币",
  },
  {
    id: "eth-diamond",
    name: "ETH 钻石",
    nameEn: "ETH Diamond",
    icon: "◆",
    price: 5,
    tier: "small",
    color: "#627EEA",
    description: "以太坊钻石闪耀",
  },
  {
    id: "diamond-hands",
    name: "钻石手",
    nameEn: "Diamond Hands",
    icon: "💎",
    price: 20,
    tier: "medium",
    color: "#60A5FA",
    description: "坚定持有，钻石之手",
  },
  {
    id: "whale-alert",
    name: "鲸鱼",
    nameEn: "Whale Alert",
    icon: "🐋",
    price: 50,
    tier: "medium",
    color: "#2DD4BF",
    description: "巨鲸出没，震撼全场",
  },
  {
    id: "satoshi-blessing",
    name: "中本聪之光",
    nameEn: "Satoshi's Blessing",
    icon: "✦",
    price: 100,
    tier: "large",
    color: "#FBBF24",
    description: "最高敬意，中本聪的祝福",
  },
];

export const giftMap = Object.fromEntries(gifts.map((g) => [g.id, g]));

// ─── 模拟礼物消息生成 ───

const giftUsernames = [
  "比特币信仰者",
  "合约战神",
  "DeFi农民",
  "链上追踪者",
  "量化大佬",
  "稳健投资",
  "加密新生",
  "波段选手",
];

// 小型礼物更常见
const giftWeights = [
  { id: "btc-coin", weight: 40 },
  { id: "doge-coin", weight: 25 },
  { id: "eth-diamond", weight: 20 },
  { id: "diamond-hands", weight: 8 },
  { id: "whale-alert", weight: 5 },
  { id: "satoshi-blessing", weight: 2 },
];

function pickRandomGift(): Gift {
  const totalWeight = giftWeights.reduce((sum, g) => sum + g.weight, 0);
  let random = Math.random() * totalWeight;
  for (const entry of giftWeights) {
    random -= entry.weight;
    if (random <= 0) return giftMap[entry.id];
  }
  return gifts[0];
}

export function generateGiftMessage(streamId: string): ChatMessage {
  const gift = pickRandomGift();
  const uIdx = Math.floor(Math.random() * giftUsernames.length);

  return {
    id: `gift-msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    streamId,
    userId: `u-gift-${uIdx}`,
    username: giftUsernames[uIdx],
    avatar: "",
    content: `支持了一枚 ${gift.icon} ${gift.name}`,
    type: "gift",
    timestamp: new Date().toISOString(),
    giftId: gift.id,
    giftName: gift.name,
    giftIcon: gift.icon,
    giftPrice: gift.price,
    giftColor: gift.color,
    giftTier: gift.tier,
  };
}
