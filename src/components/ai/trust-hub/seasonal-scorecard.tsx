"use client";

import { useState } from "react";
import type { KOLTrustData } from "@/types/trust-hub";
import { CoinBadge } from "@/components/shared/coin-badge";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  ShieldCheck,
  Scale,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SeasonalScorecardProps {
  trustData: KOLTrustData;
  defaultExpanded?: boolean;
}

function getTrustColor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 60) return "text-primary";
  if (score >= 40) return "text-yellow-400";
  return "text-destructive";
}

function getTrustBg(score: number) {
  if (score >= 80) return "bg-success/10 border-success/20";
  if (score >= 60) return "bg-primary/10 border-primary/20";
  if (score >= 40) return "bg-yellow-400/10 border-yellow-400/20";
  return "bg-destructive/10 border-destructive/20";
}

function getTrustLabel(score: number) {
  if (score >= 80) return "高度可信";
  if (score >= 60) return "值得关注";
  if (score >= 40) return "谨慎参考";
  return "风险较高";
}

export function SeasonalScorecard({
  trustData,
  defaultExpanded = false,
}: SeasonalScorecardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const metrics = [
    {
      label: "胜率",
      value: `${trustData.winRate}%`,
      sub: `${trustData.winCount}/${trustData.totalCalls}`,
      icon: Target,
      color: trustData.winRate >= 65 ? "text-success" : trustData.winRate >= 50 ? "text-primary" : "text-destructive",
    },
    {
      label: "盈亏比",
      value: `${trustData.profitLossRatio.toFixed(1)}`,
      sub: "盈利/亏损",
      icon: Scale,
      color: trustData.profitLossRatio >= 2 ? "text-success" : trustData.profitLossRatio >= 1.5 ? "text-primary" : "text-destructive",
    },
    {
      label: "平均 ROI",
      value: `${trustData.avgROI > 0 ? "+" : ""}${trustData.avgROI}%`,
      sub: "每笔收益",
      icon: TrendingUp,
      color: trustData.avgROI > 10 ? "text-success" : trustData.avgROI > 0 ? "text-primary" : "text-destructive",
    },
    {
      label: "最大回撤",
      value: `${trustData.maxDrawdown}%`,
      sub: "单笔最大亏损",
      icon: TrendingDown,
      color: trustData.maxDrawdown > -15 ? "text-success" : trustData.maxDrawdown > -25 ? "text-yellow-400" : "text-destructive",
    },
    {
      label: "喊单次数",
      value: `${trustData.totalCalls}`,
      sub: "本赛季",
      icon: BarChart3,
      color: "text-foreground",
    },
    {
      label: "言行一致",
      value: `${trustData.consistencyScore}%`,
      sub: "说到做到",
      icon: ShieldCheck,
      color: trustData.consistencyScore >= 80 ? "text-success" : trustData.consistencyScore >= 60 ? "text-primary" : "text-destructive",
    },
  ];

  return (
    <div className="rounded-xl border border-ai/10 bg-ai/[0.04]">
      {/* Header - always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-ai/[0.06]"
      >
        <Sparkles className="h-3.5 w-3.5 text-ai" />
        <span className="text-xs font-semibold text-ai">AI 交易员评分卡</span>
        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-muted-foreground">
          {trustData.seasonLabel}
        </span>

        {/* Compact trust score */}
        <div className="ml-auto flex items-center gap-2">
          <span className={cn("text-sm font-bold", getTrustColor(trustData.trustScore))}>
            {trustData.trustScore}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {getTrustLabel(trustData.trustScore)}
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-ai/10 px-4 py-3">
          {/* Trust Score Hero */}
          <div className={cn(
            "mb-4 flex items-center gap-3 rounded-xl border p-3",
            getTrustBg(trustData.trustScore)
          )}>
            <div className={cn("text-3xl font-black", getTrustColor(trustData.trustScore))}>
              {trustData.trustScore}
            </div>
            <div>
              <div className={cn("text-xs font-bold", getTrustColor(trustData.trustScore))}>
                跟单信心指数
              </div>
              <div className="text-[10px] text-muted-foreground">
                综合胜率、盈亏比、言行一致度等维度计算
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-2">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5"
                >
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Icon className="h-3 w-3" />
                    {m.label}
                  </div>
                  <div className={cn("mt-1 text-sm font-bold", m.color)}>
                    {m.value}
                  </div>
                  <div className="text-[9px] text-muted-foreground/60">
                    {m.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Calls Table */}
          {trustData.recentCalls.length > 0 && (
            <div className="mt-3">
              <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                最近喊单
              </div>
              <div className="space-y-1">
                {trustData.recentCalls.map((call) => (
                  <div
                    key={call.id}
                    className="flex items-center gap-2 rounded-lg bg-white/[0.02] px-2.5 py-2"
                  >
                    <CoinBadge symbol={call.coin} size="sm" />
                    <span className={cn(
                      "text-[10px] font-medium",
                      call.direction === "long" ? "text-success" : "text-destructive"
                    )}>
                      {call.direction === "long" ? "做多" : "做空"}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      ${call.callPrice.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-muted-foreground/40">{"→"}</span>
                    <span className="font-mono text-[10px] text-foreground/80">
                      ${call.currentPrice.toLocaleString()}
                    </span>
                    <span className={cn(
                      "ml-auto font-mono text-[10px] font-bold",
                      call.pnlPercent > 0 ? "text-success" : call.pnlPercent < 0 ? "text-destructive" : "text-muted-foreground"
                    )}>
                      {call.pnlPercent > 0 ? "+" : ""}{call.pnlPercent}%
                    </span>
                    <span className={cn(
                      "rounded-full px-1.5 py-0.5 text-[9px] font-medium",
                      call.result === "win"
                        ? "bg-success/10 text-success"
                        : call.result === "loss"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-white/[0.06] text-muted-foreground"
                    )}>
                      {call.result === "win" ? "盈" : call.result === "loss" ? "亏" : "持仓"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
