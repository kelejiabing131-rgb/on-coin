import type {
  NewsArticle,
  NewsCategory,
  NewsSentiment,
  NewsImpactLevel,
} from "@/types/news";

// ─── 分类配置 ───

export const categoryConfig: Record<
  NewsCategory,
  { label: string; color: string }
> = {
  breaking: { label: "突发", color: "hsl(var(--destructive))" },
  macro: { label: "宏观", color: "hsl(var(--primary))" },
  industry: { label: "行业", color: "hsl(var(--secondary))" },
  regulation: { label: "监管", color: "#F59E0B" },
};

// ─── 情绪配置 ───

export const sentimentConfig: Record<
  NewsSentiment,
  { label: string; icon: string; className: string }
> = {
  bullish: {
    label: "利好",
    icon: "▲",
    className: "text-success bg-success/10",
  },
  bearish: {
    label: "利空",
    icon: "▼",
    className: "text-destructive bg-destructive/10",
  },
  neutral: {
    label: "中性",
    icon: "—",
    className: "text-muted-foreground bg-white/[0.06]",
  },
};

export const impactLevelLabel: Record<NewsImpactLevel, string> = {
  high: "高影响",
  medium: "中影响",
  low: "低影响",
};

// ─── 模拟新闻数据 ───

const now = Date.now();
const min = 60 * 1000;
const hr = 60 * min;

export const mockNewsArticles: NewsArticle[] = [
  {
    id: "news-1",
    title: "美联储宣布加息25个基点，超市场预期",
    summary:
      "美联储在最新议息会议上宣布加息25个基点至5.75%-6.00%区间，高于市场此前预期的维持不变。鲍威尔表示通胀仍具粘性，不排除进一步紧缩的可能。",
    source: "Bloomberg",
    category: "macro",
    publishedAt: new Date(now - 2 * min).toISOString(),
    isBreaking: true,
    impacts: [
      { coin: "BTC", sentiment: "bearish", level: "high" },
      { coin: "ETH", sentiment: "bearish", level: "medium" },
    ],
    aiAnalysis:
      "加息超预期→美元走强→风险资产承压。历史上类似情况BTC在48小时内平均回调5-8%，需关注6万美元支撑位。",
    tags: ["BTC", "ETH", "美联储", "加息"],
  },
  {
    id: "news-2",
    title: "俄乌冲突升级：黑海航运通道被封锁",
    summary:
      "乌克兰军方证实俄罗斯已封锁黑海主要航运通道，全球粮食和能源供应链面临中断风险。欧洲天然气期货跳涨12%。",
    source: "Reuters",
    category: "macro",
    publishedAt: new Date(now - 8 * min).toISOString(),
    isBreaking: true,
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "medium" },
      { coin: "ETH", sentiment: "neutral", level: "low" },
    ],
    aiAnalysis:
      "地缘风险升级→避险情绪蔓延→黄金和BTC作为「数字黄金」受到追捧。短期波动加大，中期取决于冲突持续时间。",
    tags: ["BTC", "地缘政治", "避险"],
  },
  {
    id: "news-3",
    title: "贝莱德BTC ETF单日净流入$4.2亿，创上市以来新高",
    summary:
      "贝莱德旗下iShares Bitcoin Trust (IBIT) 昨日录得4.2亿美元净流入，刷新自今年1月上市以来的单日纪录。总资产管理规模已突破280亿美元。",
    source: "CoinDesk",
    category: "industry",
    publishedAt: new Date(now - 25 * min).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "high" },
    ],
    aiAnalysis:
      "机构资金持续涌入→买盘压力增加→对BTC中期走势形成强支撑。ETF日均流入趋势加速，表明传统金融机构配置意愿增强。",
    tags: ["BTC", "ETF", "贝莱德", "机构"],
  },
  {
    id: "news-4",
    title: "美国3月CPI同比增长2.4%，低于市场预期",
    summary:
      "美国劳工部公布3月消费者物价指数(CPI)同比上涨2.4%，低于市场预期的2.6%，核心CPI也降至3.1%。数据公布后美股期货上涨，美债收益率下行。",
    source: "Bloomberg",
    category: "macro",
    publishedAt: new Date(now - 45 * min).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "medium" },
      { coin: "ETH", sentiment: "bullish", level: "medium" },
    ],
    aiAnalysis:
      "CPI低于预期→通胀降温信号→降息预期升温→风险资产受益。市场对6月降息概率的定价已从35%升至52%。",
    tags: ["BTC", "ETH", "CPI", "通胀"],
  },
  {
    id: "news-5",
    title: "SEC正式批准以太坊现货ETF申请",
    summary:
      "美国证券交易委员会(SEC)在截止日期前批准了包括贝莱德、富达在内的多家机构提交的以太坊现货ETF申请。这是继比特币之后第二种获批的加密货币ETF。",
    source: "The Block",
    category: "regulation",
    publishedAt: new Date(now - 1.2 * hr).toISOString(),
    impacts: [
      { coin: "ETH", sentiment: "bullish", level: "high" },
      { coin: "BTC", sentiment: "bullish", level: "low" },
    ],
    aiAnalysis:
      "继BTC后第二个获批的加密ETF→机构入场通道打开→ETH需求预期大增。参考BTC ETF获批后30天内上涨40%的走势，ETH短期看涨。",
    tags: ["ETH", "SEC", "ETF", "监管"],
  },
  {
    id: "news-6",
    title: "Binance宣布下架3个低流动性交易对",
    summary:
      "Binance发布公告称将于本周五下架AKRO/BTC、DREP/BTC和PNT/USDT三个交易对，理由是流动性不足和交易量持续低迷。",
    source: "Binance",
    category: "industry",
    publishedAt: new Date(now - 1.5 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "neutral", level: "low" },
    ],
    aiAnalysis:
      "下架的是极低流动性小币种交易对，对主流币市场影响有限。属于交易所常规维护操作，无需过度解读。",
    tags: ["Binance", "下架"],
  },
  {
    id: "news-7",
    title: "日本央行意外加息至0.5%，日元大幅走强",
    summary:
      "日本央行在利率决议中意外宣布加息25个基点至0.5%，远超市场维持不变的预期。日元兑美元急涨2.3%，日经225指数下跌3.1%。",
    source: "Reuters",
    category: "macro",
    publishedAt: new Date(now - 2 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bearish", level: "medium" },
      { coin: "ETH", sentiment: "bearish", level: "medium" },
    ],
    aiAnalysis:
      "日元套利交易(Carry Trade)大规模平仓→全球风险资产抛售压力→加密市场短期承压。2024年8月的类似事件导致BTC单日下跌8%。",
    tags: ["BTC", "ETH", "日本央行", "日元"],
  },
  {
    id: "news-8",
    title: "香港证监会批准第二批虚拟资产交易平台牌照",
    summary:
      "香港证券及期货事务监察委员会(SFC)宣布批准4家机构获得虚拟资产交易平台(VATP)牌照，香港持牌平台数量增至10家。",
    source: "South China Morning Post",
    category: "regulation",
    publishedAt: new Date(now - 2.5 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "low" },
    ],
    aiAnalysis:
      "亚洲合规市场持续扩容→更多传统投资者可合规进入→长期利好行业发展。短期直接影响有限，但信号意义积极。",
    tags: ["香港", "监管", "牌照"],
  },
  {
    id: "news-9",
    title: "Solana网络TPS突破10万，创历史新高",
    summary:
      "Solana区块链在Firedancer验证器升级后，网络交易处理速度(TPS)首次突破10万大关，同时gas费维持在极低水平。多个DeFi和NFT项目宣布迁移至Solana。",
    source: "CoinDesk",
    category: "industry",
    publishedAt: new Date(now - 3 * hr).toISOString(),
    impacts: [
      { coin: "SOL", sentiment: "bullish", level: "medium" },
    ],
    aiAnalysis:
      "网络性能大幅突破→DeFi和NFT生态加速扩张→SOL基本面持续改善。与竞争链的技术差距进一步拉大。",
    tags: ["SOL", "Solana", "DeFi"],
  },
  {
    id: "news-10",
    title: "MicroStrategy再购入12,000枚BTC，持仓突破25万枚",
    summary:
      "MicroStrategy宣布以均价62,500美元再次购入12,000枚比特币，总持仓量突破250,000枚BTC，价值约156亿美元。创始人Michael Saylor表示将继续增持。",
    source: "Bloomberg",
    category: "industry",
    publishedAt: new Date(now - 3.2 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "medium" },
    ],
    aiAnalysis:
      "企业级大额增持→减少市场流通供给→对价格形成结构性支撑。MicroStrategy的持续买入向市场传递强烈信心信号。",
    tags: ["BTC", "MicroStrategy", "机构"],
  },
  {
    id: "news-11",
    title: "欧盟MiCA法规正式生效，稳定币面临合规要求",
    summary:
      "欧盟加密资产市场法规(MiCA)全面生效，所有在欧盟运营的稳定币发行方必须获得电子货币机构(EMI)牌照。Tether表示正在评估合规方案。",
    source: "Financial Times",
    category: "regulation",
    publishedAt: new Date(now - 3.8 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "neutral", level: "low" },
      { coin: "ETH", sentiment: "neutral", level: "low" },
    ],
    aiAnalysis:
      "监管框架明确化→短期增加合规成本→长期有利于行业规范发展。对BTC/ETH等非稳定币资产直接影响有限。",
    tags: ["MiCA", "欧盟", "稳定币", "监管"],
  },
  {
    id: "news-12",
    title: "以太坊Dencun升级后L2交易费降低90%",
    summary:
      "以太坊Dencun升级引入的EIP-4844(Proto-Danksharding)效果显著，Arbitrum、Optimism等主流L2的交易费用平均降低90%以上，用户活跃度大幅提升。",
    source: "The Block",
    category: "industry",
    publishedAt: new Date(now - 4 * hr).toISOString(),
    impacts: [
      { coin: "ETH", sentiment: "bullish", level: "medium" },
    ],
    aiAnalysis:
      "L2降费→用户和开发者涌入→以太坊生态整体价值提升。L2 TVL过去一周增长15%，间接利好ETH需求。",
    tags: ["ETH", "L2", "Dencun", "技术"],
  },
  {
    id: "news-13",
    title: "美国非农就业数据大幅不及预期，失业率升至4.3%",
    summary:
      "美国劳工部公布的非农就业报告显示，3月新增就业仅12万人，远低于预期的20万人。失业率从4.1%上升至4.3%，引发经济衰退担忧。",
    source: "Reuters",
    category: "macro",
    publishedAt: new Date(now - 4.5 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "medium" },
      { coin: "ETH", sentiment: "bullish", level: "low" },
    ],
    aiAnalysis:
      "就业疲软→经济放缓信号→美联储降息预期增强→流动性宽松预期利好风险资产。但需警惕衰退恐慌导致的短期避险抛售。",
    tags: ["BTC", "非农", "就业", "宏观"],
  },
  {
    id: "news-14",
    title: "Uniswap推出v4版本，引入hook机制",
    summary:
      "去中心化交易所Uniswap正式发布v4版本，核心创新是引入「hooks」可编程模块，允许开发者在流动性池中嵌入自定义逻辑，如限价单、动态费率等。",
    source: "CoinDesk",
    category: "industry",
    publishedAt: new Date(now - 5 * hr).toISOString(),
    impacts: [
      { coin: "ETH", sentiment: "bullish", level: "low" },
    ],
    aiAnalysis:
      "DeFi头部协议创新升级→以太坊生态吸引力增强→但短期对ETH价格直接影响有限，更多是长期生态利好。",
    tags: ["ETH", "Uniswap", "DeFi"],
  },
  {
    id: "news-15",
    title: "特朗普签署行政令：建立美国国家比特币储备",
    summary:
      "美国总统特朗普签署行政令，宣布将从联邦没收的比特币中划拨约20万枚BTC建立「战略比特币储备」，并指示财政部研究进一步增持方案。",
    source: "Bloomberg",
    category: "regulation",
    publishedAt: new Date(now - 5.5 * hr).toISOString(),
    isBreaking: true,
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "high" },
    ],
    aiAnalysis:
      "国家级储备→BTC主权资产地位确立→供需结构根本性改变。这是加密货币史上里程碑事件，长期极度利好BTC价格发现。",
    tags: ["BTC", "特朗普", "国家储备", "政策"],
  },
  {
    id: "news-16",
    title: "黄金价格突破$2,800/盎司创历史新高",
    summary:
      "受地缘政治紧张和央行购金潮推动，现货黄金价格首次突破每盎司2,800美元大关。分析师指出避险需求是主要推手。",
    source: "Reuters",
    category: "macro",
    publishedAt: new Date(now - 5.8 * hr).toISOString(),
    impacts: [
      { coin: "BTC", sentiment: "bullish", level: "low" },
    ],
    aiAnalysis:
      "黄金创新高→避险资产整体受追捧→BTC作为「数字黄金」叙事强化。但注意两者短期相关性并不稳定。",
    tags: ["BTC", "黄金", "避险"],
  },
];
