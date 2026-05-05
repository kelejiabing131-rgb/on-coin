"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import {
  mockMarketCoins,
  generateCandlesLC,
  getAIAnalysis,
  mockKOLOpinions,
} from "@/data/mock-market";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Users,
  Target,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

type Timeframe = "1H" | "4H" | "1D" | "1W";

const timeframes: { key: Timeframe; label: string }[] = [
  { key: "1H", label: "1H" },
  { key: "4H", label: "4H" },
  { key: "1D", label: "1D" },
  { key: "1W", label: "1W" },
];

function formatLargeNumber(num: number): string {
  if (num >= 1_000_000_000_000)
    return `$${(num / 1_000_000_000_000).toFixed(2)}T`;
  if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(2)}B`;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
}

const trendConfig = {
  bullish: { color: "text-success", bg: "bg-success/10", label: "看多" },
  bearish: {
    color: "text-destructive",
    bg: "bg-destructive/10",
    label: "看空",
  },
  neutral: {
    color: "text-muted-foreground",
    bg: "bg-white/[0.06]",
    label: "中性",
  },
};

const levelConfig = {
  support: { color: "#22c55e", label: "支撑" },
  resistance: { color: "#ef4444", label: "阻力" },
  target: { color: "#f59e0b", label: "目标" },
};

export default function CoinDetailPage() {
  const params = useParams();
  const router = useRouter();
  const symbol = (params.symbol as string)?.toUpperCase();

  const coin = mockMarketCoins.find((c) => c.symbol === symbol);

  const [timeframe, setTimeframe] = useState<Timeframe>("1D");
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<
    typeof import("lightweight-charts").createChart
  > | null>(null);

  const aiAnalysis = coin ? getAIAnalysis(symbol) : null;
  const kolOpinions = mockKOLOpinions[symbol] || [];
  const bullishCount = kolOpinions.filter(
    (k) => k.sentiment === "bullish"
  ).length;
  const bearishCount = kolOpinions.filter(
    (k) => k.sentiment === "bearish"
  ).length;
  const neutralCount = kolOpinions.filter(
    (k) => k.sentiment === "neutral"
  ).length;

  // 初始化图表
  useEffect(() => {
    if (!chartContainerRef.current || !coin) return;

    const initChart = async () => {
      const { createChart, ColorType, CandlestickSeries, HistogramSeries } =
        await import("lightweight-charts");

      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }

      const container = chartContainerRef.current;
      if (!container) return;

      const chart = createChart(container, {
        width: container.clientWidth,
        height: 400,
        layout: {
          background: { type: ColorType.Solid, color: "transparent" },
          textColor: "rgba(255,255,255,0.5)",
          fontSize: 11,
        },
        grid: {
          vertLines: { color: "rgba(255,255,255,0.04)" },
          horzLines: { color: "rgba(255,255,255,0.04)" },
        },
        crosshair: {
          vertLine: {
            color: "rgba(255,255,255,0.15)",
            labelBackgroundColor: "rgba(255,255,255,0.1)",
          },
          horzLine: {
            color: "rgba(255,255,255,0.15)",
            labelBackgroundColor: "rgba(255,255,255,0.1)",
          },
        },
        timeScale: {
          borderColor: "rgba(255,255,255,0.08)",
          timeVisible: true,
          secondsVisible: false,
        },
        rightPriceScale: {
          borderColor: "rgba(255,255,255,0.08)",
        },
      });

      const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: "#22c55e",
        downColor: "#ef4444",
        borderUpColor: "#22c55e",
        borderDownColor: "#ef4444",
        wickUpColor: "#22c55e",
        wickDownColor: "#ef4444",
      });

      const volumeSeries = chart.addSeries(HistogramSeries, {
        color: "rgba(255,255,255,0.08)",
        priceFormat: { type: "volume" },
        priceScaleId: "volume",
      });

      chart.priceScale("volume").applyOptions({
        scaleMargins: { top: 0.8, bottom: 0 },
      });

      const candles = generateCandlesLC(coin.price, 100, timeframe);
      candleSeries.setData(
        candles.map((c) => ({
          time: c.time as import("lightweight-charts").UTCTimestamp,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
        }))
      );
      volumeSeries.setData(
        candles.map((c) => ({
          time: c.time as import("lightweight-charts").UTCTimestamp,
          value: c.volume || 0,
          color:
            c.close >= c.open
              ? "rgba(34,197,94,0.15)"
              : "rgba(239,68,68,0.15)",
        }))
      );

      // AI 关键位标注 — 在 K 线图上画价格线
      if (aiAnalysis) {
        for (const level of aiAnalysis.keyLevels) {
          const cfg = levelConfig[level.type];
          candleSeries.createPriceLine({
            price: level.price,
            color: cfg.color,
            lineWidth: 1,
            lineStyle: 2, // Dashed
            axisLabelVisible: true,
            title: `${cfg.label}: ${level.label}`,
          });
        }
      }

      chart.timeScale().fitContent();
      chartRef.current = chart;
    };

    initChart();

    const handleResize = () => {
      if (chartRef.current && chartContainerRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [coin, timeframe, aiAnalysis]);

  if (!coin) {
    return (
      <div className="flex h-[50vh] items-center justify-center text-muted-foreground">
        未找到币种 {symbol}
      </div>
    );
  }

  const changeAmount = coin.price * (coin.change24h / 100);
  const isPositive = coin.change24h >= 0;

  return (
    <div className="p-4 md:p-6">
      {/* 顶部导航 */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            返回
          </button>

          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: coin.color }}
            >
              {coin.symbol.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold">{coin.symbol}</h1>
                <span className="text-sm text-muted-foreground">
                  {coin.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold font-mono">
            {formatPrice(coin.price)}
          </div>
          <div
            className={cn(
              "flex items-center justify-end gap-1 text-sm font-medium",
              isPositive ? "text-success" : "text-destructive"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {isPositive ? "+" : ""}
            {coin.change24h.toFixed(2)}%
            <span className="text-xs opacity-70">
              ({isPositive ? "+" : ""}
              {formatPrice(changeAmount)})
            </span>
          </div>
        </div>
      </div>

      {/* K线图 */}
      <div className="mb-4 overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        <div ref={chartContainerRef} className="h-[400px] w-full" />
      </div>

      {/* 时间周期 + 关键位图例 */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {timeframes.map((tf) => (
            <button
              key={tf.key}
              onClick={() => setTimeframe(tf.key)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                timeframe === tf.key
                  ? "bg-primary/15 text-primary"
                  : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
              )}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {/* 关键位图例 */}
        {aiAnalysis && aiAnalysis.keyLevels.length > 0 && (
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="inline-block h-px w-3 border-t border-dashed border-success" />
              支撑
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-px w-3 border-t border-dashed border-destructive" />
              阻力
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-px w-3 border-t border-dashed border-yellow-500" />
              目标
            </span>
          </div>
        )}
      </div>

      {/* AI 行情解读 */}
      {aiAnalysis && (
        <div className="mb-4 rounded-2xl border border-ai/20 bg-ai/[0.03] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ai" />
              <span className="text-sm font-bold text-ai">AI 行情解读</span>
            </div>
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                trendConfig[aiAnalysis.trend].bg,
                trendConfig[aiAnalysis.trend].color
              )}
            >
              {aiAnalysis.trendLabel}
            </span>
          </div>

          <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
            {aiAnalysis.summary}
          </p>

          {/* 关键价位 */}
          {aiAnalysis.keyLevels.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {aiAnalysis.keyLevels.map((level, idx) => {
                const cfg = levelConfig[level.type];
                const Icon =
                  level.type === "support"
                    ? ShieldCheck
                    : level.type === "target"
                    ? Target
                    : AlertTriangle;
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-xs"
                  >
                    <Icon
                      className="h-3 w-3"
                      style={{ color: cfg.color }}
                    />
                    <span className="text-muted-foreground">{cfg.label}</span>
                    <span className="font-mono font-semibold" style={{ color: cfg.color }}>
                      ${level.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground/60">
                      {level.label}
                    </span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* KOL 观点聚合 */}
      {kolOpinions.length > 0 && (
        <div className="mb-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold">KOL 观点</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {bullishCount > 0 && (
                <span className="text-success">{bullishCount} 看多</span>
              )}
              {bearishCount > 0 && (
                <span className="text-destructive">{bearishCount} 看空</span>
              )}
              {neutralCount > 0 && (
                <span className="text-muted-foreground">
                  {neutralCount} 中性
                </span>
              )}
            </div>
          </div>

          {/* 多空比例条 */}
          <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="flex h-full">
              {bullishCount > 0 && (
                <div
                  className="bg-success"
                  style={{
                    width: `${
                      (bullishCount / kolOpinions.length) * 100
                    }%`,
                  }}
                />
              )}
              {neutralCount > 0 && (
                <div
                  className="bg-muted-foreground/40"
                  style={{
                    width: `${
                      (neutralCount / kolOpinions.length) * 100
                    }%`,
                  }}
                />
              )}
              {bearishCount > 0 && (
                <div
                  className="bg-destructive"
                  style={{
                    width: `${
                      (bearishCount / kolOpinions.length) * 100
                    }%`,
                  }}
                />
              )}
            </div>
          </div>

          <div className="space-y-3">
            {kolOpinions.map((kol, idx) => {
              const cfg = trendConfig[kol.sentiment];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]"
                >
                  <Link
                    href={`/kol/${kol.kolId}`}
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/50 to-secondary/50 text-sm font-bold text-white"
                  >
                    {kol.kolAvatar}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/kol/${kol.kolId}`}
                        className="text-sm font-semibold hover:underline"
                      >
                        {kol.kolName}
                      </Link>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                          cfg.bg,
                          cfg.color
                        )}
                      >
                        {cfg.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground/50">
                        {kol.timeAgo} · {kol.source}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {kol.opinion}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 市场数据 */}
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <h3 className="mb-4 text-sm font-semibold">市场数据</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div>
            <div className="text-xs text-muted-foreground">市值</div>
            <div className="mt-1 text-sm font-medium">
              {formatLargeNumber(coin.marketCap)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">24h 成交量</div>
            <div className="mt-1 text-sm font-medium">
              {formatLargeNumber(coin.volume24h)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">24h 最高</div>
            <div className="mt-1 text-sm font-medium text-success">
              {formatPrice(coin.high24h)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">24h 最低</div>
            <div className="mt-1 text-sm font-medium text-destructive">
              {formatPrice(coin.low24h)}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>{formatPrice(coin.low24h)}</span>
            <span>24h 价格范围</span>
            <span>{formatPrice(coin.high24h)}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-destructive via-yellow-500 to-success"
              style={{
                width: `${
                  ((coin.price - coin.low24h) /
                    (coin.high24h - coin.low24h)) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}
