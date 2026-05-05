"use client";

import Link from "next/link";
import { cn, formatNumber } from "@/lib/utils";
import { KOL } from "@/types";
import { CoinBadge } from "@/components/shared/coin-badge";
import { Users, Target, Radio, Sparkles } from "lucide-react";
import { useState } from "react";

interface KOLCardProps {
  kol: KOL;
  matchScore?: number;
  showAIIntro?: boolean;
}

export function KOLCard({ kol, matchScore, showAIIntro = true }: KOLCardProps) {
  const [showIntro, setShowIntro] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowIntro(true)}
      onMouseLeave={() => setShowIntro(false)}
    >
      <Link href={`/kol/${kol.id}`}>
        <div className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.1] hover:bg-white/[0.04]">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div className={cn(
              "relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-lg font-bold",
              kol.isLive && "ring-2 ring-success ring-offset-2 ring-offset-background"
            )}>
              {kol.displayName[0]}
              {kol.isLive && (
                <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-success">
                  <Radio className="h-2.5 w-2.5 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-medium truncate">{kol.displayName}</span>
                {kol.isVerified && (
                  <span className="text-xs text-primary">✓</span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">@{kol.username}</div>
            </div>

            {matchScore !== undefined && matchScore > 60 && (
              <div className="flex items-center gap-1 rounded-full bg-ai/10 px-2 py-1 text-[10px] font-medium text-ai">
                <Sparkles className="h-3 w-3" />
                {matchScore}% 匹配
              </div>
            )}
          </div>

          {/* Style */}
          <div className="mt-3 text-xs text-muted-foreground">{kol.tradingStyle}</div>

          {/* Coins */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {kol.focusCoins.map((coin) => (
              <CoinBadge key={coin} symbol={coin} />
            ))}
          </div>

          {/* Stats */}
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {formatNumber(kol.followers)}
            </span>
            <span className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {kol.accuracy}% 准确率
            </span>
            <span>{kol.totalStreams} 场直播</span>
          </div>
        </div>
      </Link>

      {/* AI Introduction Tooltip */}
      {showAIIntro && showIntro && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 animate-fade-in rounded-xl border border-ai/20 bg-card/95 p-4 shadow-xl backdrop-blur-xl">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ai">
            <Sparkles className="h-3 w-3" />
            AI 智能介绍
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {kol.bio}
          </p>
          <div className="mt-2 text-[10px] text-muted-foreground/60">
            主讲：{kol.focusCoins.join("、")} · {kol.tradingStyle}
          </div>
        </div>
      )}
    </div>
  );
}
