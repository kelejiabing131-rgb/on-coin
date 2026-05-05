"use client";

import { useState } from "react";
import type { RationaleDistribution } from "@/types/consensus";
import { cn } from "@/lib/utils";

interface RationaleChartProps {
  data: RationaleDistribution;
}

export function RationaleChart({ data }: RationaleChartProps) {
  const [activeTab, setActiveTab] = useState<"bullish" | "bearish">("bullish");

  const rationales =
    activeTab === "bullish" ? data.bullishRationales : data.bearishRationales;
  const accentColor = activeTab === "bullish" ? "success" : "destructive";
  const label = activeTab === "bullish" ? "看多依据分布" : "看空依据分布";

  return (
    <div>
      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-lg bg-white/[0.03] p-1">
        <button
          onClick={() => setActiveTab("bullish")}
          className={cn(
            "flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
            activeTab === "bullish"
              ? "bg-success/15 text-success"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          看多依据
        </button>
        <button
          onClick={() => setActiveTab("bearish")}
          className={cn(
            "flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
            activeTab === "bearish"
              ? "bg-destructive/15 text-destructive"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          看空依据
        </button>
      </div>

      {/* Label */}
      <p className="mb-3 text-[10px] uppercase tracking-wider text-muted-foreground/60">
        {label}
      </p>

      {/* Bars */}
      <div className="space-y-3">
        {rationales.map((r) => (
          <div key={r.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-foreground/80">{r.label}</span>
              <span className={cn("font-mono font-medium", `text-${accentColor}`)}>
                {r.percentage}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  activeTab === "bullish"
                    ? "bg-gradient-to-r from-success/80 to-success/40"
                    : "bg-gradient-to-r from-destructive/80 to-destructive/40"
                )}
                style={{ width: `${r.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
