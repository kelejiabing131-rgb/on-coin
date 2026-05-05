"use client";

import type { DivergencePoint } from "@/types/consensus";
import { Flame, Swords } from "lucide-react";
import { cn } from "@/lib/utils";

interface DivergenceCardsProps {
  data: DivergencePoint[];
}

function HeatBadge({ score }: { score: number }) {
  const level =
    score >= 80 ? "极热" : score >= 60 ? "激烈" : score >= 40 ? "温和" : "平淡";
  const color =
    score >= 80
      ? "text-orange-400 bg-orange-400/10"
      : score >= 60
        ? "text-yellow-400 bg-yellow-400/10"
        : "text-muted-foreground bg-white/[0.04]";

  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium", color)}>
      <Flame className="h-2.5 w-2.5" />
      {level} {score}
    </span>
  );
}

export function DivergenceCards({ data }: DivergenceCardsProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
        暂无分歧数据
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground/60">
        <Swords className="h-3 w-3" />
        多空决战点
      </p>

      {data.map((point) => (
        <div
          key={point.id}
          className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-2">
            <span className="text-xs font-medium text-foreground">{point.title}</span>
            <HeatBadge score={point.heatScore} />
          </div>

          {/* Bull vs Bear */}
          <div className="grid grid-cols-2 divide-x divide-white/[0.04]">
            {/* Bullish side */}
            <div className="border-l-2 border-l-success/40 p-2.5">
              <span className="text-[10px] font-medium text-success">多方观点</span>
              {point.bullishKOLs.map((kol) => (
                <div key={kol.name} className="mt-1.5">
                  <span className="text-[10px] font-medium text-foreground/70">
                    {kol.name}
                  </span>
                  <p className="text-[10px] leading-relaxed text-muted-foreground">
                    {kol.argument}
                  </p>
                </div>
              ))}
            </div>

            {/* Bearish side */}
            <div className="border-r-2 border-r-destructive/40 p-2.5">
              <span className="text-[10px] font-medium text-destructive">空方观点</span>
              {point.bearishKOLs.map((kol) => (
                <div key={kol.name} className="mt-1.5">
                  <span className="text-[10px] font-medium text-foreground/70">
                    {kol.name}
                  </span>
                  <p className="text-[10px] leading-relaxed text-muted-foreground">
                    {kol.argument}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
