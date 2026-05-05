"use client";

import { useState, useRef } from "react";
import type { StrategyType, BacktestConfig, BacktestResult } from "@/types/strategy";
import {
  strategyTemplates,
  sandboxCoins,
  generateMockBacktest,
} from "@/data/mock-strategy";
import { CoinBadge } from "@/components/shared/coin-badge";
import { BacktestResultCard } from "@/components/ai/backtest-result-card";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Sparkles,
  FlaskConical,
  ChevronDown,
  AlertTriangle,
  Loader2,
  Target,
  ShieldAlert,
  Gauge,
  Clock,
  DollarSign,
  Percent,
  Info,
} from "lucide-react";
import Link from "next/link";

const periodOptions = [
  { label: "7 天", value: "过去 7 天" },
  { label: "14 天", value: "过去 14 天" },
  { label: "30 天", value: "过去 30 天" },
  { label: "90 天", value: "过去 90 天" },
];

const timeframeOptions = ["15m", "1H", "4H", "1D"];
const leverageOptions = [1, 2, 3, 5];

function getRiskLevel(config: { stopLoss: number; leverage: number; positionSize: number }) {
  let risk = 0;
  if (config.leverage >= 5) risk += 3;
  else if (config.leverage >= 3) risk += 2;
  else if (config.leverage >= 2) risk += 1;
  if (config.stopLoss <= -15) risk += 2;
  else if (config.stopLoss <= -10) risk += 1;
  if (config.positionSize >= 30) risk += 2;
  else if (config.positionSize >= 20) risk += 1;
  if (risk >= 5) return { level: "极高", color: "text-destructive", bg: "bg-destructive/10 border-destructive/20" };
  if (risk >= 3) return { level: "高", color: "text-destructive", bg: "bg-destructive/10 border-destructive/20" };
  if (risk >= 2) return { level: "中", color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/20" };
  return { level: "低", color: "text-success", bg: "bg-success/10 border-success/20" };
}

export default function SandboxPage() {
  // 策略选择
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyType>("macd_cross");
  const [selectedCoin, setSelectedCoin] = useState("SOL");
  const [selectedPeriod, setSelectedPeriod] = useState("过去 30 天");

  // 核心参数
  const [timeframe, setTimeframe] = useState("4H");
  const [stopLoss, setStopLoss] = useState(-5);
  const [takeProfit, setTakeProfit] = useState(12);

  // 高级参数
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [positionSize, setPositionSize] = useState(10);
  const [leverage, setLeverage] = useState(1);
  const [initialCapital, setInitialCapital] = useState(10000);

  // 回测状态
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<BacktestResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const template = strategyTemplates.find((t) => t.type === selectedStrategy)!;
  const risk = getRiskLevel({ stopLoss, leverage, positionSize });

  // 切换策略时加载 AI 推荐值
  const handleStrategyChange = (type: StrategyType) => {
    setSelectedStrategy(type);
    const tpl = strategyTemplates.find((t) => t.type === type)!;
    const rec = tpl.aiRecommended;
    if (rec.timeframe) setTimeframe(rec.timeframe);
    if (rec.stopLoss) setStopLoss(rec.stopLoss);
    if (rec.takeProfit) setTakeProfit(rec.takeProfit);
    if (rec.positionSize) setPositionSize(rec.positionSize);
    if (rec.leverage) setLeverage(rec.leverage);
    setResult(null);
  };

  const handleRun = () => {
    setIsRunning(true);
    setResult(null);

    const config: BacktestConfig = {
      timeframe,
      dataSource: "Binance 现货",
      initialCapital,
      positionSize,
      stopLoss,
      takeProfit,
      leverage,
      fee: 0.1,
      slippage: 0.05,
      entryCondition: template.entryCondition,
      exitCondition: template.exitCondition,
    };

    // 模拟 2 秒加载
    setTimeout(() => {
      const res = generateMockBacktest(selectedStrategy, selectedCoin, selectedPeriod, config);
      setResult(res);
      setIsRunning(false);
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }, 2000);
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/profile"
          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">策略沙盒</h1>
          <p className="text-xs text-muted-foreground">
            自定义参数，模拟历史回测
          </p>
        </div>
        <span className="ml-auto rounded-full bg-ai/10 px-2.5 py-0.5 text-[10px] text-ai">
          <FlaskConical className="mr-1 inline h-3 w-3" />
          沙盒模式
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        {/* Left: Configuration */}
        <div className="space-y-5">
          {/* 1. 策略选择 */}
          <GlassCard className="p-4">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-ai" />
              选择策略
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {strategyTemplates.map((tpl) => (
                <button
                  key={tpl.type}
                  onClick={() => handleStrategyChange(tpl.type)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    selectedStrategy === tpl.type
                      ? "border-ai/30 bg-ai/10"
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                  )}
                >
                  <div className={cn(
                    "text-xs font-bold",
                    selectedStrategy === tpl.type ? "text-ai" : "text-foreground"
                  )}>
                    {tpl.label}
                  </div>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
                    {tpl.description}
                  </p>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* 2. 币种 + 周期 */}
          <GlassCard className="p-4">
            <h2 className="mb-3 text-sm font-semibold">选择币种与周期</h2>
            <div className="mb-3 flex flex-wrap gap-2">
              {sandboxCoins.map((coin) => (
                <button
                  key={coin}
                  onClick={() => { setSelectedCoin(coin); setResult(null); }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    selectedCoin === coin
                      ? "bg-primary/20 text-primary"
                      : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                  )}
                >
                  {coin}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {periodOptions.map((p) => (
                <button
                  key={p.value}
                  onClick={() => { setSelectedPeriod(p.value); setResult(null); }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    selectedPeriod === p.value
                      ? "bg-white/[0.1] text-foreground"
                      : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </GlassCard>

          {/* 3. 核心参数 */}
          <GlassCard className="p-4">
            <h2 className="mb-3 text-sm font-semibold">核心参数</h2>

            {/* K线周期 */}
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" /> K线周期
                </label>
                <span className="text-[10px] text-ai">AI 推荐: {template.aiRecommended.timeframe}</span>
              </div>
              <div className="flex gap-2">
                {timeframeOptions.map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={cn(
                      "flex-1 rounded-lg py-2 text-xs font-medium transition-all",
                      timeframe === tf
                        ? "bg-white/[0.1] text-foreground"
                        : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                    )}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* 止损 */}
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ShieldAlert className="h-3 w-3" /> 止损
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-ai">AI: {template.aiRecommended.stopLoss}%</span>
                  <span className="text-sm font-bold text-destructive">{stopLoss}%</span>
                </div>
              </div>
              <input
                type="range"
                min={-20}
                max={-1}
                step={1}
                value={stopLoss}
                onChange={(e) => setStopLoss(Number(e.target.value))}
                className="w-full accent-destructive"
              />
              <div className="flex justify-between text-[9px] text-muted-foreground/40">
                <span>-20%</span>
                <span>-1%</span>
              </div>
            </div>

            {/* 止盈 */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Target className="h-3 w-3" /> 止盈
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-ai">AI: +{template.aiRecommended.takeProfit}%</span>
                  <span className="text-sm font-bold text-success">+{takeProfit}%</span>
                </div>
              </div>
              <input
                type="range"
                min={3}
                max={50}
                step={1}
                value={takeProfit}
                onChange={(e) => setTakeProfit(Number(e.target.value))}
                className="w-full accent-success"
              />
              <div className="flex justify-between text-[9px] text-muted-foreground/40">
                <span>+3%</span>
                <span>+50%</span>
              </div>
            </div>
          </GlassCard>

          {/* 4. 高级参数 */}
          <GlassCard className="overflow-hidden">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/[0.02]"
            >
              <span>高级参数</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform duration-200",
                  showAdvanced && "rotate-180"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300",
                showAdvanced ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="space-y-4 border-t border-white/[0.06] px-4 py-4">
                {/* 仓位 */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Percent className="h-3 w-3" /> 单笔仓位
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-ai">AI: {template.aiRecommended.positionSize}%</span>
                      <span className="text-sm font-bold">{positionSize}%</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={1}
                    value={positionSize}
                    onChange={(e) => setPositionSize(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-[9px] text-muted-foreground/40">
                    <span>5%</span>
                    <span>50%</span>
                  </div>
                </div>

                {/* 杠杆 */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Gauge className="h-3 w-3" /> 杠杆
                    </label>
                    <span className="text-[10px] text-ai">AI: {template.aiRecommended.leverage}x</span>
                  </div>
                  <div className="flex gap-2">
                    {leverageOptions.map((lev) => (
                      <button
                        key={lev}
                        onClick={() => setLeverage(lev)}
                        className={cn(
                          "flex-1 rounded-lg py-2 text-xs font-medium transition-all",
                          leverage === lev
                            ? lev >= 5
                              ? "bg-destructive/20 text-destructive"
                              : lev >= 3
                              ? "bg-yellow-400/20 text-yellow-400"
                              : "bg-white/[0.1] text-foreground"
                            : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                        )}
                      >
                        {lev}x
                        {lev >= 5 && " ⚠"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 初始资金 */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="flex items-center gap-1 text-xs text-muted-foreground">
                      <DollarSign className="h-3 w-3" /> 模拟初始资金
                    </label>
                    <span className="text-sm font-bold">${initialCapital.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2">
                    {[1000, 5000, 10000, 50000].map((cap) => (
                      <button
                        key={cap}
                        onClick={() => setInitialCapital(cap)}
                        className={cn(
                          "flex-1 rounded-lg py-2 text-xs font-medium transition-all",
                          initialCapital === cap
                            ? "bg-white/[0.1] text-foreground"
                            : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                        )}
                      >
                        ${(cap / 1000).toFixed(0)}k
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right: Summary + Run + Result */}
        <div className="space-y-4">
          {/* Config Summary */}
          <GlassCard className="sticky top-20 space-y-4 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <FlaskConical className="h-4 w-4 text-primary" />
              回测配置摘要
            </h2>

            <div className="space-y-2">
              <SummaryRow label="策略" value={template.label} />
              <SummaryRow
                label="币种"
                value={<CoinBadge symbol={selectedCoin} size="sm" />}
              />
              <SummaryRow label="周期" value={selectedPeriod} />
              <SummaryRow label="K线" value={timeframe} />
              <SummaryRow
                label="止损"
                value={<span className="text-destructive">{stopLoss}%</span>}
              />
              <SummaryRow
                label="止盈"
                value={<span className="text-success">+{takeProfit}%</span>}
              />
              <SummaryRow label="仓位" value={`${positionSize}%`} />
              <SummaryRow
                label="杠杆"
                value={
                  leverage === 1 ? (
                    "无杠杆"
                  ) : (
                    <span className={leverage >= 3 ? "text-yellow-400" : ""}>
                      {leverage}x
                    </span>
                  )
                }
              />
            </div>

            {/* Risk Indicator */}
            <div className={cn("flex items-center gap-2 rounded-lg border p-2.5", risk.bg)}>
              <AlertTriangle className={cn("h-4 w-4", risk.color)} />
              <div>
                <div className={cn("text-xs font-bold", risk.color)}>
                  风险等级: {risk.level}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {risk.level === "低"
                    ? "参数保守，适合学习验证"
                    : risk.level === "中"
                    ? "参数适中，注意回撤控制"
                    : "高杠杆/宽止损，回撤风险极大"}
                </div>
              </div>
            </div>

            {/* AI 对比提示 */}
            {(stopLoss !== template.aiRecommended.stopLoss ||
              takeProfit !== template.aiRecommended.takeProfit ||
              leverage !== template.aiRecommended.leverage) && (
              <div className="flex items-start gap-2 rounded-lg border border-ai/10 bg-ai/[0.04] p-2.5">
                <Info className="mt-0.5 h-3 w-3 flex-shrink-0 text-ai" />
                <p className="text-[10px] leading-relaxed text-ai/80">
                  你的参数与 AI 推荐值不同。回测后可以对比差异，看看哪种设定更适合当前市场。
                </p>
              </div>
            )}

            {/* Run button */}
            <button
              onClick={handleRun}
              disabled={isRunning}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all",
                isRunning
                  ? "bg-ai/10 text-ai/50"
                  : "bg-ai/20 text-ai hover:bg-ai/30"
              )}
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  回测中...
                </>
              ) : (
                <>
                  <FlaskConical className="h-4 w-4" />
                  开始回测
                </>
              )}
            </button>

            {/* Disclaimer */}
            <p className="text-center text-[8px] uppercase tracking-[0.15em] text-muted-foreground/20">
              NON-FINANCIAL ADVICE · 历史不代表未来
            </p>
          </GlassCard>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div ref={resultRef} className="mt-6">
          <BacktestResultCard
            result={result}
            onClose={() => setResult(null)}
          />
        </div>
      )}
    </div>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-medium">{value}</span>
    </div>
  );
}
