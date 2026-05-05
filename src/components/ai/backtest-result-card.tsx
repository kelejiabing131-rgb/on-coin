"use client";

import { useState } from "react";
import type { BacktestResult } from "@/types/strategy";
import { CoinBadge } from "@/components/shared/coin-badge";
import {
  Sparkles,
  Target,
  Scale,
  BarChart3,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  X,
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
import { cn } from "@/lib/utils";

interface BacktestResultCardProps {
  result: BacktestResult;
  onClose: () => void;
}

export function BacktestResultCard({ result, onClose }: BacktestResultCardProps) {
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [configExpanded, setConfigExpanded] = useState(false);
  const { config } = result;

  const metrics = [
    {
      label: "胜率",
      value: `${result.winRate}%`,
      icon: Target,
      color:
        result.winRate >= 65
          ? "text-success"
          : result.winRate >= 50
          ? "text-primary"
          : "text-destructive",
    },
    {
      label: "盈亏比",
      value: result.pnlRatio.toFixed(1),
      icon: Scale,
      color:
        result.pnlRatio >= 2
          ? "text-success"
          : result.pnlRatio >= 1.5
          ? "text-primary"
          : "text-destructive",
    },
    {
      label: "交易次数",
      value: `${result.totalTrades}`,
      icon: BarChart3,
      color: "text-foreground",
    },
    {
      label: "最大回撤",
      value: `${result.maxDrawdown}%`,
      icon: TrendingDown,
      color: "text-destructive",
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-xl border border-ai/20 bg-ai/[0.06]">
      {/* 免责过渡层 */}
      {!disclaimerAccepted && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-background/80 p-6 backdrop-blur-sm">
          <AlertTriangle className="h-8 w-8 text-yellow-400" />
          <div className="max-w-sm text-center">
            <p className="text-sm font-semibold">历史回测免责声明</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              以下回测结果基于历史数据，<strong className="text-foreground">不构成任何投资建议</strong>。
              历史表现不代表未来收益，加密货币交易存在极高风险，可能导致全部本金损失。
            </p>
          </div>
          <button
            onClick={() => setDisclaimerAccepted(true)}
            className="rounded-xl bg-ai/20 px-6 py-2.5 text-sm font-bold text-ai transition-all hover:bg-ai/30"
          >
            我理解，查看结果
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-ai">
          <Sparkles className="h-3 w-3" />
          AI 沙盒回测
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2">
          <CoinBadge symbol={result.coin} size="md" />
          <div>
            <h3 className="text-sm font-bold">
              ${result.coin} · {result.strategyLabel}
            </h3>
            <p className="text-[10px] text-muted-foreground">
              {result.period} · 来源: {result.kolName}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 px-4 pb-4 sm:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3"
            >
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <Icon className="h-3 w-3" />
                {m.label}
              </div>
              <div className={cn("mt-1 text-lg font-black", m.color)}>
                {m.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Avg Return */}
      <div className="mx-4 mb-3 flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-2">
        <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">平均每笔收益</span>
        <span
          className={cn(
            "ml-auto text-sm font-bold",
            result.avgReturn > 0 ? "text-success" : "text-destructive"
          )}
        >
          {result.avgReturn > 0 ? "+" : ""}
          {result.avgReturn}%
        </span>
      </div>

      {/* Config expand toggle */}
      <button
        onClick={() => setConfigExpanded(!configExpanded)}
        className="flex w-full items-center justify-center gap-1.5 border-t border-white/[0.06] py-2 text-[10px] text-muted-foreground transition-colors hover:bg-white/[0.03] hover:text-foreground"
      >
        <Settings2 className="h-3 w-3" />
        {configExpanded ? "收起回测参数" : "查看回测参数"}
        <ChevronDown
          className={cn(
            "h-3 w-3 transition-transform duration-200",
            configExpanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded config details */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          configExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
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

      {/* Watermark / Disclaimer footer */}
      <div className="relative border-t border-white/[0.04] px-4 py-2.5">
        <p className="text-center text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground/20">
          NON-FINANCIAL ADVICE · 历史不代表未来
        </p>
      </div>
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
