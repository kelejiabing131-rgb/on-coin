export interface CryptoTerm {
  key: string;
  label: string;
  category: "technical" | "defi" | "macro" | "trading" | "blockchain";
  explanation: string;
  example: string;
}

export const cryptoTerms: CryptoTerm[] = [
  // 技术分析
  {
    key: "rsi",
    label: "RSI（相对强弱指数）",
    category: "technical",
    explanation:
      "RSI 是一个衡量价格涨跌速度的指标，数值 0-100。超过 70 通常意味着\"超买\"（可能要跌），低于 30 意味着\"超卖\"（可能要涨）。",
    example: "比如 BTC 的 RSI 到了 82，说明短期涨太快了，可能会回调。",
  },
  {
    key: "macd",
    label: "MACD（指数平滑异同移动平均线）",
    category: "technical",
    explanation:
      "MACD 是判断趋势方向和强弱的指标。当 MACD 线上穿信号线（金叉）通常是买入信号，下穿（死叉）是卖出信号。",
    example: "KOL 说\"MACD 金叉了\"，意思是短期趋势可能转为上涨。",
  },
  {
    key: "double-top",
    label: "双顶形态",
    category: "technical",
    explanation:
      "价格两次涨到差不多的高点后回落，形成像字母\"M\"的形状。这通常是下跌信号，说明上方有很强的阻力。",
    example: "BTC 在 $67k 两次碰到天花板后掉下来，这就是双顶。",
  },
  {
    key: "support-resistance",
    label: "支撑位 / 阻力位",
    category: "technical",
    explanation:
      "支撑位是价格跌到这里容易\"反弹\"的位置（像地板）。阻力位是价格涨到这里容易\"回落\"的位置（像天花板）。",
    example: "BTC 的 $65k 是支撑位——每次跌到这里都有人买入，价格就弹回去了。",
  },
  {
    key: "bollinger-bands",
    label: "布林带",
    category: "technical",
    explanation:
      "布林带是价格波动范围的\"通道\"，由三条线组成。价格碰到上轨可能要跌，碰到下轨可能要涨，中轨是平均线。",
    example: "\"BTC 触及布林带下轨\"意思是价格已经跌到了正常波动的底部。",
  },
  {
    key: "volume",
    label: "成交量",
    category: "technical",
    explanation:
      "在一段时间内交易的数量。成交量大说明很多人在买卖，市场活跃。\"放量上涨\"是好事，\"缩量上涨\"可能不持久。",
    example: "BTC 突破 $70k 时成交量翻倍，说明这次突破是\"真突破\"。",
  },
  // DeFi
  {
    key: "tvl",
    label: "TVL（总锁仓价值）",
    category: "defi",
    explanation:
      "TVL 是指锁定在一个 DeFi 协议里的资金总量。TVL 越高，说明越多人信任并使用这个协议。",
    example: "Aave 的 TVL 是 $120 亿，说明有很多资金存在里面赚利息。",
  },
  {
    key: "staking",
    label: "质押（Staking）",
    category: "defi",
    explanation:
      "把你的加密货币锁定在区块链网络中来获得奖励。类似银行定期存款——锁定一段时间，获得利息。",
    example: "质押 ETH 可以获得年化约 4% 的收益。",
  },
  {
    key: "liquidity-pool",
    label: "流动性池",
    category: "defi",
    explanation:
      "用户把两种代币存入一个\"池子\"中，让其他人可以交易。作为回报，你能赚取交易手续费。",
    example: "你在 Uniswap 存入 ETH 和 USDC，别人用这个池子交易时你赚手续费。",
  },
  {
    key: "yield-farming",
    label: "流动性挖矿",
    category: "defi",
    explanation:
      "通过在 DeFi 协议中提供资金来赚取奖励代币。是一种用加密货币\"生钱\"的方式，但有风险。",
    example: "在 Curve 上存入稳定币，可以同时赚到交易手续费 + CRV 代币奖励。",
  },
  // 宏观
  {
    key: "fed-rate",
    label: "美联储利率",
    category: "macro",
    explanation:
      "美联储（美国中央银行）设定的基准利率。加息意味着借钱更贵，资金从风险资产（包括加密货币）流出；降息则相反。",
    example: "美联储宣布降息 25 个基点，BTC 通常会因为流动性增加而上涨。",
  },
  {
    key: "cpi",
    label: "CPI（消费者物价指数）",
    category: "macro",
    explanation:
      "衡量通货膨胀的指标。CPI 高意味着物价在涨（通胀高），美联储更可能加息，对加密市场偏利空。",
    example: "CPI 数据低于预期，市场预期美联储不会加息，BTC 应声上涨。",
  },
  {
    key: "non-farm",
    label: "非农就业数据",
    category: "macro",
    explanation:
      "每月公布的美国就业市场数据。就业强劲 → 经济好 → 美联储可能加息 → 对加密市场可能利空。",
    example: "非农大超预期，说明经济太热，市场担心加息，BTC 短线下跌。",
  },
  // 交易
  {
    key: "leverage",
    label: "杠杆",
    category: "trading",
    explanation:
      "用少量资金控制更大金额的交易。10 倍杠杆意味着 $100 可以做 $1000 的交易。收益放大 10 倍，但亏损也放大 10 倍。",
    example: "用 10 倍杠杆做多 BTC，BTC 涨 5% 你赚 50%，但跌 10% 你就爆仓了。",
  },
  {
    key: "liquidation",
    label: "爆仓 / 清算",
    category: "trading",
    explanation:
      "当你用杠杆交易且亏损达到一定程度时，交易所会强制关闭你的仓位。你投入的保证金可能全部损失。",
    example: "BTC 突然暴跌 15%，全网 24 小时爆仓金额达到 $5 亿。",
  },
  {
    key: "long-short",
    label: "做多 / 做空",
    category: "trading",
    explanation:
      "做多 = 看涨，先买入等涨了卖出赚差价。做空 = 看跌，先借来卖掉等跌了再买回来还，赚差价。",
    example: "KOL 说\"我在 $67k 开多\"，意思是他认为 BTC 会涨，买入了。",
  },
  {
    key: "stop-loss",
    label: "止损",
    category: "trading",
    explanation:
      "预设一个价格，当亏损到这个点时自动卖出，防止损失继续扩大。是控制风险最基本的操作。",
    example: "在 $67k 买入 BTC，设 $65k 止损——最多亏 3%，不会更多。",
  },
  // 区块链
  {
    key: "on-chain",
    label: "链上数据",
    category: "blockchain",
    explanation:
      "直接从区块链上获取的数据，比如大户转账、交易所资金流入流出。这些数据是公开透明的，不能造假。",
    example: "链上数据显示有 1 万个 BTC 从交易所转出——说明大户在囤币，看涨信号。",
  },
  {
    key: "gas-fee",
    label: "Gas 费",
    category: "blockchain",
    explanation:
      "在以太坊等区块链上做交易时要付的\"手续费\"。网络越拥堵，Gas 费越高。",
    example: "现在以太坊 Gas 费太高了，转一次 ETH 要 $20 手续费。",
  },
  {
    key: "halving",
    label: "比特币减半",
    category: "blockchain",
    explanation:
      "大约每 4 年，比特币矿工的奖励减少一半。供应减少但需求不变，历史上每次减半后价格都大幅上涨。",
    example: "2024 年减半后，BTC 从 $30k 涨到了 $70k 以上。",
  },
];

/** 模拟直播中 KOL 会提到的术语时间表 */
export const streamTermSchedule = [
  { termKey: "double-top", delayMs: 15000 },
  { termKey: "rsi", delayMs: 35000 },
  { termKey: "support-resistance", delayMs: 55000 },
  { termKey: "macd", delayMs: 80000 },
  { termKey: "volume", delayMs: 105000 },
  { termKey: "leverage", delayMs: 130000 },
  { termKey: "tvl", delayMs: 160000 },
  { termKey: "staking", delayMs: 190000 },
];

export function getTermByKey(key: string): CryptoTerm | undefined {
  return cryptoTerms.find((t) => t.key === key);
}
