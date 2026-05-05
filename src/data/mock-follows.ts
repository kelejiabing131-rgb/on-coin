export interface FollowedUser {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  bio: string;
  metFrom: string; // 怎么认识的
}

// 关注的 KOL（用 id 引用 mockKOLs）
export const followedKOLIds = ["kol-1", "kol-2", "kol-4"];

// 关注的用户（通过小队/直播认识的朋友）
export const followedUsers: FollowedUser[] = [
  {
    id: "user-friend-1",
    name: "CryptoTrader_小明",
    avatar: "M",
    isOnline: true,
    bio: "BTC 现货玩家，专注技术面",
    metFrom: "加密之王直播 · 小队",
  },
  {
    id: "user-friend-2",
    name: "DeFi小白兔",
    avatar: "D",
    isOnline: false,
    bio: "DeFi 爱好者，慢慢学习中",
    metFrom: "DeFi 大师直播 · 小队",
  },
  {
    id: "user-friend-3",
    name: "链上侦探",
    avatar: "链",
    isOnline: true,
    bio: "Nansen / Arkham 重度用户，链上数据分析",
    metFrom: "加密之王的粉丝群",
  },
  {
    id: "user-friend-4",
    name: "量化新手",
    avatar: "量",
    isOnline: false,
    bio: "Python 量化入门中，求带",
    metFrom: "加密之王直播 · 小队",
  },
];
