"use client";

import { useState } from "react";
import { mockBacktestHistory } from "@/data/mock-strategy";
import type { BacktestResult } from "@/types/strategy";
import { CoinBadge } from "@/components/shared/coin-badge";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Target,
  Scale,
  TrendingDown,
  TrendingUp,
  ArrowLeft,
  ChevronDown,
  Clock,
  Database,
  DollarSign,
  ShieldAlert,
  Crosshair,
  LogOut,
  Percent,
  Gauge,
  Settings2,
} from "lucide-react";
import Link from "next/link";

export default function BacktestHistoryPage() {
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
          <h1 className="text-xl font-bold">回测记录</h1>
          <p className="text-xs text-muted-foreground">
            共 {mockBacktestHistory.length} 条历史回测
          </p>
        </div>
        <span className="ml-auto rounded-full bg-ai/10 px-2.5 py-0.5 text-[10px] text-ai">
          <Sparkles className="mr-1 inline h-3 w-3" />
          AI 沙盒回测
        </span>
      </div>

      {/* List */}
      {mockBacktestHistory.length === 0 ? (
        <div className="flex min-h-[30vh] items-center justify-center">
          <p className="text-sm text-muted-foreground">暂无回测记录</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockBacktestHistory.map((bt) => (
            <BacktestHistoryItem key={bt.id} bt={bt} />
          ))}
        </div>
      )}
    </div>
  );
}

function BacktestHistoryItem({ bt }: { bt: BacktestResult }) {
  const [expanded, setExpanded] = useState(false);
  const { config } = bt;

  return (
    <GlassCard className="overflow-hidden">
      {/* Title */}
      <div className="flex items-center gap-3 border-b border-white/[0.04] px-4 py-3">
        <CoinBadge symbol={bt.coin} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold">
            ${bt.coin} · {bt.strategyLabel}
          </h3>
          <p className="text-[10px] text-muted-foreground">
            {bt.period} · 来源: {bt.kolName} ·{" "}
            {new Date(bt.createdAt).toLocaleDateString("zh-CN")}
          </p>
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-medium",
            bt.avgReturn > 0
              ? "bg-success/10 text-success"
              : "bg-destructive/10 text-destructive"
          )}
        >
          {bt.avgReturn > 0 ? "+" : ""}
          {bt.avgReturn}% 均收益
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-px bg-white/[0.04]">
        <MetricCell
          icon={Target}
          label="胜率"
          value={`${bt.winRate}%`}
          color={
            bt.winRate >= 65
              ? "text-success"
              : bt.winRate >= 50
              ? "text-primary"
              : "text-destructive"
          }
        />
        <MetricCell
          icon={Scale}
          label="盈亏比"
          value={bt.pnlRatio.toFixed(1)}
          color={
            bt.pnlRatio >= 2
              ? "text-success"
              : bt.pnlRatio >= 1.5
              ? "text-primary"
              : "text-destructive"
          }
        />
        <MetricCell
          icon={TrendingUp}
          label="交易次数"
          value={`${bt.totalTrades}`}
          color="text-foreground"
        />
        <MetricCell
          icon={TrendingDown}
          label="最大回撤"
          value={`${bt.maxDrawdown}%`}
          color="text-destructive"
        />
      </div>

      {/* Expand toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-center gap-1.5 border-t border-white/[0.04] py-2 text-[10px] text-muted-foreground transition-colors hover:bg-white/[0.03] hover:text-foreground"
      >
        <Settings2 className="h-3 w-3" />
        {expanded ? "收起回测参数" : "查看回测参数"}
        <ChevronDown
          className={cn(
            "h-3 w-3 transition-transform duration-200",
            expanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded config details */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          expanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="border-t border-white/[0.06] bg-white/[0.01] px-4 py-3">
          {/* 基础设置 */}
          <div className="mb-3">
            <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              模拟环境
            </h4>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <ConfigItem icon={Clock} label="K线周期" value={config.timeframe} />
              <ConfigItem icon={Database} label="数据源" value={config.dataSource} />
              <ConfigItem
                icon={DollarSign}
                label="初始资金"
                value={`$${config.initialCapital.toLocaleString()}`}
              />
              <ConfigItem
                icon={Percent}
                label="单笔仓位"
                value={`${config.positionSize}%`}
              />
              <ConfigItem
                icon={Gauge}
                label="杠杆"
                value={config.leverage === 1 ? "无杠杆" : `${config.leverage}x`}
              />
              <ConfigItem
                icon={Percent}
                label="手续费"
                value={`${config.fee}%`}
                sub={`滑点 ${config.slippage}%`}
              />
            </div>
          </div>

          {/* 风控设置 */}
          <div className="mb-3">
            <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              风控设置
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-destructive/10 bg-destructive/[0.04] p-2.5">
                <div className="flex items-center gap-1 text-[10px] text-destructive/80">
                  <ShieldAlert className="h-3 w-3" />
                  止损
                </div>
                <div className="mt-0.5 text-sm font-bold text-destructive">
                  {config.stopLoss}%
                </div>
              </div>
              <div className="rounded-lg border border-success/10 bg-success/[0.04] p-2.5">
                <div className="flex items-center gap-1 text-[10px] text-success/80">
                  <Target className="h-3 w-3" />
                  止盈
                </div>
                <div className="mt-0.5 text-sm font-bold text-success">
                  +{config.takeProfit}%
                </div>
              </div>
            </div>
          </div>

          {/* 进出场条件 */}
          <div>
            <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              策略逻辑
            </h4>
            <div className="space-y-2">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="mb-1 flex items-center gap-1 text-[10px] font-medium text-primary">
                  <Crosshair className="h-3 w-3" />
                  入场条件
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {config.entryCondition}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="mb-1 flex items-center gap-1 text-[10px] font-medium text-yellow-400">
                  <LogOut className="h-3 w-3" />
                  出场条件
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {config.exitCondition}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-white/[0.04] px-4 py-1.5">
        <p className="text-center text-[8px] uppercase tracking-[0.15em] text-muted-foreground/15">
          NON-FINANCIAL ADVICE · 历史不代表未来
        </p>
      </div>
    </GlassCard>
  );
}

function MetricCell({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-background px-3 py-2.5">
      <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
        <Icon className="h-2.5 w-2.5" />
        {label}
      </div>
      <div className={cn("mt-0.5 text-sm font-bold", color)}>{value}</div>
    </div>
  );
}

function ConfigItem({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
      <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
        <Icon className="h-2.5 w-2.5" />
        {label}
      </div>
      <div className="mt-0.5 text-xs font-medium text-foreground">{value}</div>
      {sub && <div className="text-[9px] text-muted-foreground/60">{sub}</div>}
    </div>
  );
}
