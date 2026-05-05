"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";
import { mockViewpointBalance } from "@/data/mock-cognitive-explore";
import { mockKOLs } from "@/data/mock-kols";
import { Scale, ChevronRight, TrendingUp, TrendingDown } from "lucide-react";

export function ViewpointBalance() {
  const balance = mockViewpointBalance;
  const bearishKol = mockKOLs.find((k) => k.id === balance.bearishKolId);

  return (
    <GlassCard className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Scale className="h-4 w-4 text-yellow-400" />
        <h2 className="text-sm font-semibold">观点平衡度</h2>
      </div>

      {/* 多空进度条 */}
      <div className="mb-3">
        <div className="mb-1.5 flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1 font-medium text-success">
            <TrendingUp className="h-3 w-3" />
            看多 {balance.bullishPercent}%
          </span>
          <span className="flex items-center gap-1 font-medium text-destructive">
            看空 {balance.bearishPercent}%
            <TrendingDown className="h-3 w-3" />
          </span>
        </div>
        <div className="flex h-2 overflow-hidden rounded-full">
          <div
            className="rounded-l-full bg-success/60"
            style={{ width: `${balance.bullishPercent}%` }}
          />
          <div
            className="rounded-r-full bg-destructive/60"
            style={{ width: `${balance.bearishPercent}%` }}
          />
        </div>
      </div>

      {/* 建议文案 */}
      <p className="mb-3 text-[11px] leading-relaxed text-muted-foreground">
        {balance.suggestion}
      </p>

      {/* 推荐空头 KOL */}
      {bearishKol && (
        <Link
          href={`/kol/${bearishKol.id}`}
          className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 transition-colors hover:bg-white/[0.08]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-destructive/20 to-secondary/20 text-xs font-bold">
              {bearishKol.avatar}
            </div>
            <div>
              <span className="text-xs font-medium">{bearishKol.displayName}</span>
              <p className="text-[10px] text-muted-foreground">{bearishKol.tradingStyle}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-ai">
            看看空头怎么说
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </Link>
      )}
    </GlassCard>
  );
}
