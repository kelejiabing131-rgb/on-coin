export interface KOLClip {
  id: string;
  kolId: string;
  title: string;
  type: "clip" | "original"; // clip=直播切片, original=原创作品
  duration: number; // 秒
  viewCount: number;
  likeCount: number;
  publishedAt: string;
  tags: string[];
  sourceStreamId?: string; // 切片来源的直播 ID
  sourceStreamTitle?: string;
}

export const mockClips: KOLClip[] = [
  // kol-1 加密之王
  {
    id: "clip-1",
    kolId: "kol-1",
    title: "3 分钟看懂 BTC 周线双底形态",
    type: "clip",
    duration: 195,
    viewCount: 45200,
    likeCount: 3200,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    tags: ["BTC", "技术分析"],
    sourceStreamId: "stream-1",
    sourceStreamTitle: "BTC 突破在即？实盘分析关键支撑位",
  },
  {
    id: "clip-2",
    kolId: "kol-1",
    title: "RSI 背离实战教学：如何判断顶部和底部",
    type: "original",
    duration: 480,
    viewCount: 89300,
    likeCount: 7800,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    tags: ["BTC", "ETH", "技术分析"],
  },
  {
    id: "clip-3",
    kolId: "kol-1",
    title: "$67,200 关键支撑位深度解析",
    type: "clip",
    duration: 240,
    viewCount: 32100,
    likeCount: 2100,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    tags: ["BTC"],
    sourceStreamId: "stream-1",
    sourceStreamTitle: "BTC 突破在即？实盘分析关键支撑位",
  },
  {
    id: "clip-4",
    kolId: "kol-1",
    title: "新手必看：如何用 3 个指标判断买卖点",
    type: "original",
    duration: 720,
    viewCount: 156000,
    likeCount: 12400,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    tags: ["BTC", "ETH", "教学"],
  },
  {
    id: "clip-5",
    kolId: "kol-1",
    title: "ETH/BTC 汇率到底了吗？链上数据告诉你答案",
    type: "original",
    duration: 540,
    viewCount: 67800,
    likeCount: 5600,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    tags: ["ETH", "链上数据"],
  },
  // kol-2 DeFi 大师
  {
    id: "clip-6",
    kolId: "kol-2",
    title: "Aave v4 跨链借贷：DeFi 的下一个杀手级应用",
    type: "original",
    duration: 600,
    viewCount: 41200,
    likeCount: 3400,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    tags: ["DeFi", "AAVE"],
  },
  {
    id: "clip-7",
    kolId: "kol-2",
    title: "直播精华：5 分钟读懂流动性挖矿收益计算",
    type: "clip",
    duration: 310,
    viewCount: 28900,
    likeCount: 1900,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
    tags: ["DeFi", "教学"],
    sourceStreamId: "stream-2",
    sourceStreamTitle: "DeFi 新协议深度拆解",
  },
  // kol-3 短线之神
  {
    id: "clip-8",
    kolId: "kol-3",
    title: "SOL 突破失败复盘：为什么我选错了",
    type: "clip",
    duration: 180,
    viewCount: 52300,
    likeCount: 4100,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    tags: ["SOL", "复盘"],
    sourceStreamId: "stream-3",
    sourceStreamTitle: "SOL 实时操盘",
  },
  {
    id: "clip-9",
    kolId: "kol-3",
    title: "合约交易止损设置：我的 5 条铁律",
    type: "original",
    duration: 420,
    viewCount: 98700,
    likeCount: 8200,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    tags: ["合约", "风控", "教学"],
  },
  // kol-4 宏观巨鲸
  {
    id: "clip-10",
    kolId: "kol-4",
    title: "美联储降息对加密市场意味着什么？",
    type: "original",
    duration: 660,
    viewCount: 73400,
    likeCount: 6100,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    tags: ["宏观", "BTC"],
  },
];
