"use client";

import { useState } from "react";
import type { KOLTrustData } from "@/types/trust-hub";
import { CoinBadge } from "@/components/shared/coin-badge";
import { ShieldCheck, ShieldAlert, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProofOfTradeBadgeProps {
  trustData: KOLTrustData;
}

const positionSizeLabel: Record<string, string> = {
  heavy: "重仓",
  medium: "中仓",
  light: "轻仓",
};

export function ProofOfTradeBadge({ trustData }: ProofOfTradeBadgeProps) {
  const [expanded, setExpanded] = useState(false);
  const { verificationLevel, latestProof, recentCalls } = trustData;

  if (verificationLevel === "none") return null;

  const isFull = verificationLevel === "full";

  return (
    <div className="relative">
      {/* Badge */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-all",
          isFull
            ? "bg-success/10 text-success hover:bg-success/20"
            : "bg-white/[0.06] text-muted-foreground hover:bg-white/[0.1]"
        )}
      >
        {isFull ? (
          <ShieldCheck className="h-3 w-3 animate-pulse" />
        ) : (
          <ShieldAlert className="h-3 w-3" />
        )}
        {isFull ? "实盘已验证" : "部分验证"}
        {expanded ? (
          <ChevronUp className="h-2.5 w-2.5" />
        ) : (
          <ChevronDown className="h-2.5 w-2.5" />
        )}
      </button>

      {/* Latest proof notification */}
      {isFull && latestProof && !expanded && (
        <div className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-success/[0.06] border border-success/10 px-2.5 py-1.5 text-[10px] text-success/90">
          <ShieldCheck className="h-3 w-3 flex-shrink-0" />
          <span>
            AI 核查：已于 {latestProof.minutesAgo} 分钟前
            {latestProof.action === "buy" ? "建仓" : "平仓"}{" "}
            ${latestProof.coin} · {positionSizeLabel[latestProof.positionSize]}
          </span>
        </div>
      )}

      {/* Expanded: recent calls */}
      {expanded && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-white/[0.08] bg-background/95 p-3 shadow-xl backdrop-blur-xl">
          {/* Header */}
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              最近喊单记录
            </span>
            <span className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              isFull ? "bg-success/10 text-success" : "bg-white/[0.06] text-muted-foreground"
            )}>
              {isFull ? "链上全验证" : "部分验证 (DEX)"}
            </span>
          </div>

          {/* Latest proof highlight */}
          {latestProof && (
            <div className="mb-2.5 flex items-center gap-2 rounded-lg border border-success/15 bg-success/[0.06] px-2.5 py-2 text-[11px]">
              <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0 text-success" />
              <div>
                <span className="font-medium text-success">实盘验证</span>
                <span className="text-muted-foreground">
                  {" "}— {latestProof.minutesAgo} 分钟前
                  {latestProof.action === "buy" ? "买入" : "卖出"}{" "}
                </span>
                <span className="font-medium">${latestProof.coin}</span>
                <span className="text-muted-foreground">
                  {" "}· {positionSizeLabel[latestProof.positionSize]}
                </span>
              </div>
            </div>
          )}

          {/* Recent calls list */}
          <div className="space-y-1.5">
            {recentCalls.slice(0, 3).map((call) => (
              <div
                key={call.id}
                className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2.5 py-2"
              >
                <CoinBadge symbol={call.coin} size="sm" />
                <span className={cn(
                  "text-[10px] font-medium",
                  call.direction === "long" ? "text-success" : "text-destructive"
                )}>
                  {call.direction === "long" ? "做多" : "做空"}
                </span>
                <span className="flex-1 text-right font-mono text-[10px] text-muted-foreground">
                  ${call.callPrice.toLocaleString()}
                </span>
                <span className={cn(
                  "min-w-[48px] text-right font-mono text-[10px] font-medium",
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
  );
}
