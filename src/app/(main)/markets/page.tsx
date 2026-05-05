"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatPrice, formatNumber } from "@/lib/utils";
import {
  mockMarketCoins,
  mockExchanges,
  mockKOLRankings,
} from "@/data/mock-market";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Search,
  Flame,
  Sparkles,
  Shield,
  CheckCircle2,
  Users,
  Building2,
  Crown,
} from "lucide-react";

// 迷你走势图 SVG
function Sparkline({
  data,
  positive,
  width = 80,
  height = 28,
}: {
  data: number[];
  positive: boolean;
  width?: number;
  height?: number;
}) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} className="flex-shrink-0">
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#22c55e" : "#ef4444"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 格式化大数值
function formatLargeNumber(num: number): string {
  if (num >= 1_000_000_000_000)
    return `$${(num / 1_000_000_000_000).toFixed(2)}T`;
  if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(2)}B`;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  return `$${formatNumber(num)}`;
}

// 格式化粉丝数
function formatFollowers(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

const tabs = [
  { key: "coins", label: "币种" },
  { key: "exchanges", label: "交易所" },
  { key: "kol", label: "KOL" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function MarketsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("coins");
  const [search, setSearch] = useState("");

  const coins = mockMarketCoins;

  // 搜索过滤
  const filtered = useMemo(() => {
    if (!search.trim()) return coins;
    const q = search.toLowerCase();
    return coins.filter(
      (c) =>
        c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
    );
  }, [coins, search]);

  // 顶部三栏数据
  const topByMarketCap = [...coins]
    .sort((a, b) => b.marketCap - a.marketCap)
    .slice(0, 3);
  const topGainers = [...coins]
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, 3);
  const topLosers = [...coins]
    .sort((a, b) => a.change24h - b.change24h)
    .slice(0, 3);

  return (
    <div className="p-4 md:p-6">
      {/* 页面标题 */}
      <div className="mb-6 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <BarChart3 className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">行情</h1>
          <p className="text-xs text-muted-foreground">
            加密货币实时市场数据
          </p>
        </div>
      </div>

      {/* Tab 切换 */}
      <div className="mb-6 flex gap-1 border-b border-white/[0.06]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "relative px-4 py-2.5 text-sm font-medium transition-colors",
              activeTab === tab.key
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground/70"
            )}
          >
            {tab.label}
            {activeTab === tab.key && (
              <div className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* ─── 币种 Tab ─── */}
      {activeTab === "coins" && (
        <>
          {/* 顶部三栏 */}
          <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* 热门 */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <Flame className="h-4 w-4 text-orange-400" />
                热门
              </div>
              <div className="space-y-2.5">
                {topByMarketCap.map((coin) => (
                  <Link
                    key={coin.symbol}
                    href={`/markets/${coin.symbol}`}
                    className="flex items-center justify-between text-sm transition-colors hover:text-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: coin.color }}
                      />
                      <span className="font-medium">{coin.symbol}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {formatPrice(coin.price)}
                      </span>
                      <span
                        className={cn(
                          "w-16 text-right text-xs font-medium",
                          coin.change24h >= 0
                            ? "text-success"
                            : "text-destructive"
                        )}
                      >
                        {coin.change24h >= 0 ? "+" : ""}
                        {coin.change24h.toFixed(2)}%
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 涨幅榜 */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-success" />
                涨幅榜
              </div>
              <div className="space-y-2.5">
                {topGainers.map((coin) => (
                  <Link
                    key={coin.symbol}
                    href={`/markets/${coin.symbol}`}
                    className="flex items-center justify-between text-sm transition-colors hover:text-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: coin.color }}
                      />
                      <span className="font-medium">{coin.symbol}</span>
                    </div>
                    <span className="text-xs font-medium text-success">
                      +{coin.change24h.toFixed(2)}%
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* 跌幅榜 */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <TrendingDown className="h-4 w-4 text-destructive" />
                跌幅榜
              </div>
              <div className="space-y-2.5">
                {topLosers.map((coin) => (
                  <Link
                    key={coin.symbol}
                    href={`/markets/${coin.symbol}`}
                    className="flex items-center justify-between text-sm transition-colors hover:text-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: coin.color }}
                      />
                      <span className="font-medium">{coin.symbol}</span>
                    </div>
                    <span className="text-xs font-medium text-destructive">
                      {coin.change24h.toFixed(2)}%
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* 搜索 */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索币种..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20 md:w-72"
            />
          </div>

          {/* 币种表格 */}
          <div className="overflow-x-auto rounded-2xl border border-white/[0.06] bg-white/[0.02]">
            {/* 表头 */}
            <div className="grid grid-cols-[2fr_1fr_1fr_80px] items-center border-b border-white/[0.06] px-4 py-3 text-xs font-medium text-muted-foreground md:grid-cols-[2fr_1fr_1fr_1fr_1fr_80px]">
              <span>币种</span>
              <span className="text-right">价格</span>
              <span className="text-right">24h 涨跌</span>
              <span className="hidden text-right md:block">24h 成交量</span>
              <span className="hidden text-right md:block">市值</span>
              <span className="text-right">走势</span>
            </div>

            {/* 行 */}
            {filtered.map((coin) => (
              <Link
                key={coin.symbol}
                href={`/markets/${coin.symbol}`}
                className="grid grid-cols-[2fr_1fr_1fr_80px] items-center border-b border-white/[0.04] px-4 py-3.5 transition-colors hover:bg-white/[0.03] md:grid-cols-[2fr_1fr_1fr_1fr_1fr_80px]"
              >
                {/* 币种 */}
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: coin.color }}
                  >
                    {coin.symbol.charAt(0)}
                  </div>
                  <div>
                    <span className="text-sm font-semibold">{coin.symbol}</span>
                    <span className="ml-1.5 text-xs text-muted-foreground">
                      {coin.name}
                    </span>
                  </div>
                </div>

                {/* 价格 */}
                <span className="text-right font-mono text-sm">
                  {formatPrice(coin.price)}
                </span>

                {/* 24h 涨跌 */}
                <span
                  className={cn(
                    "text-right text-sm font-medium",
                    coin.change24h >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {coin.change24h >= 0 ? "+" : ""}
                  {coin.change24h.toFixed(2)}%
                </span>

                {/* 24h 成交量 */}
                <span className="hidden text-right text-xs text-muted-foreground md:block">
                  {formatLargeNumber(coin.volume24h)}
                </span>

                {/* 市值 */}
                <span className="hidden text-right text-xs text-muted-foreground md:block">
                  {formatLargeNumber(coin.marketCap)}
                </span>

                {/* 迷你走势图 */}
                <div className="flex justify-end">
                  <Sparkline
                    data={coin.sparkline}
                    positive={coin.change24h >= 0}
                  />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* ─── 交易所 Tab ─── */}
      {activeTab === "exchanges" && (
        <>
          {/* AI 评级说明 */}
          <div className="mb-6 rounded-2xl border border-ai/20 bg-ai/[0.03] p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ai/15">
                <Sparkles className="h-3.5 w-3.5 text-ai" />
              </div>
              <span className="text-sm font-semibold text-ai">
                AI 智能评级
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              基于交易量、安全性、用户规模、储备金证明、监管合规等多维数据，AI
              自动综合评估并每日更新排名。评分仅供参考，不构成投资建议。
            </p>
          </div>

          {/* 交易所列表 */}
          <div className="space-y-3">
            {mockExchanges.map((exchange, index) => (
              <div
                key={exchange.id}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-start gap-4">
                  {/* 排名 */}
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className={cn(
                        "text-lg font-bold",
                        index === 0
                          ? "text-yellow-400"
                          : index === 1
                            ? "text-gray-300"
                            : index === 2
                              ? "text-amber-600"
                              : "text-muted-foreground/50"
                      )}
                    >
                      #{index + 1}
                    </span>
                  </div>

                  {/* Logo + 信息 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                        style={{ backgroundColor: exchange.color }}
                      >
                        {exchange.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">
                            {exchange.name}
                          </span>
                          {exchange.hasProofOfReserves && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {exchange.founded}年
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {exchange.users}
                          </span>
                        </div>
                      </div>

                      {/* AI 评分 */}
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ai/30 bg-ai/10">
                          <span className="text-sm font-bold text-ai">
                            {exchange.aiScore}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground/60">
                          AI分
                        </span>
                      </div>
                    </div>

                    {/* 数据行 */}
                    <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="text-muted-foreground">
                        24h量:{" "}
                        <span className="font-mono text-foreground/80">
                          {formatLargeNumber(exchange.volume24h)}
                        </span>
                      </span>
                      <span className="text-muted-foreground">
                        交易对:{" "}
                        <span className="text-foreground/80">
                          {exchange.markets}
                        </span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3 text-muted-foreground" />
                        <span
                          className={cn(
                            "font-medium",
                            exchange.securityLevel === "AAA"
                              ? "text-success"
                              : exchange.securityLevel === "AA"
                                ? "text-blue-400"
                                : "text-yellow-400"
                          )}
                        >
                          {exchange.securityLevel}
                        </span>
                      </span>
                      {exchange.hasProofOfReserves && (
                        <span className="text-success">储备金已验证</span>
                      )}
                    </div>

                    {/* AI 评语 */}
                    <div className="mb-2 flex items-start gap-1.5">
                      <Sparkles className="mt-0.5 h-3 w-3 flex-shrink-0 text-ai/60" />
                      <span className="text-xs text-muted-foreground">
                        {exchange.aiSummary}
                      </span>
                    </div>

                    {/* 特色标签 */}
                    <div className="flex flex-wrap gap-1.5">
                      {exchange.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] text-muted-foreground"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ─── KOL Tab ─── */}
      {activeTab === "kol" && (
        <>
          {/* AI 评级说明 */}
          <div className="mb-6 rounded-2xl border border-ai/20 bg-ai/[0.03] p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ai/15">
                <Sparkles className="h-3.5 w-3.5 text-ai" />
              </div>
              <span className="text-sm font-semibold text-ai">
                AI 热度排行
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              基于准确率、粉丝增长、直播观看量、互动率、内容质量等多维数据，AI
              每日自动计算排名。排名仅反映综合热度，不代表投资建议的可靠性。
            </p>
          </div>

          {/* KOL 列表 */}
          <div className="space-y-3">
            {mockKOLRankings.map((kol, index) => (
              <Link
                key={kol.kolId}
                href={`/kol/${kol.kolId}`}
                className="block rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-start gap-4">
                  {/* 排名 */}
                  <div className="flex flex-col items-center gap-1">
                    {index < 3 ? (
                      <Crown
                        className={cn(
                          "h-5 w-5",
                          index === 0
                            ? "text-yellow-400"
                            : index === 1
                              ? "text-gray-300"
                              : "text-amber-600"
                        )}
                      />
                    ) : (
                      <span className="text-lg font-bold text-muted-foreground/50">
                        #{index + 1}
                      </span>
                    )}
                  </div>

                  {/* 头像 + 信息 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-sm font-bold">
                        {kol.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">
                            {kol.displayName}
                          </span>
                          <span
                            className={cn(
                              "rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                              kol.sentimentTrend === "bullish"
                                ? "bg-success/15 text-success"
                                : kol.sentimentTrend === "bearish"
                                  ? "bg-destructive/15 text-destructive"
                                  : "bg-white/[0.08] text-muted-foreground"
                            )}
                          >
                            {kol.sentimentTrend === "bullish"
                              ? "看多"
                              : kol.sentimentTrend === "bearish"
                                ? "看空"
                                : "中性"}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {kol.tradingStyle}
                        </span>
                      </div>

                      {/* AI 评分 */}
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ai/30 bg-ai/10">
                          <span className="text-sm font-bold text-ai">
                            {kol.aiScore}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground/60">
                          AI分
                        </span>
                      </div>
                    </div>

                    {/* 数据行 */}
                    <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="text-muted-foreground">
                        准确率:{" "}
                        <span
                          className={cn(
                            "font-medium",
                            kol.accuracy >= 70
                              ? "text-success"
                              : kol.accuracy >= 60
                                ? "text-yellow-400"
                                : "text-muted-foreground"
                          )}
                        >
                          {kol.accuracy}%
                        </span>
                      </span>
                      <span className="text-muted-foreground">
                        粉丝:{" "}
                        <span className="text-foreground/80">
                          {formatFollowers(kol.followers)}
                        </span>
                      </span>
                      <span className="text-muted-foreground">
                        周观看:{" "}
                        <span className="text-foreground/80">
                          {formatFollowers(kol.weeklyViews)}
                        </span>
                      </span>
                      <span className="text-muted-foreground">
                        关注:{" "}
                        <span className="font-medium text-primary">
                          {kol.topCoin}
                        </span>
                      </span>
                    </div>

                    {/* AI 排名理由 */}
                    <div className="flex items-start gap-1.5">
                      <Sparkles className="mt-0.5 h-3 w-3 flex-shrink-0 text-ai/60" />
                      <span className="text-xs text-muted-foreground">
                        {kol.aiReason}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="h-4" />
    </div>
  );
}
