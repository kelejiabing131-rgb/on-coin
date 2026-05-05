"use client";

import type { TimelineBlock } from "@/types/timeline";
import { CoinBadge } from "@/components/shared/coin-badge";
import { SentimentIndicator } from "@/components/shared/sentiment-indicator";
import { Sparkles, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlphaTimelineProps {
  blocks: TimelineBlock[];
  className?: string;
  onSeekToTime?: (seconds: number) => void;
}

export function AlphaTimeline({ blocks, className, onSeekToTime }: AlphaTimelineProps) {
  return (
    <div className={cn("px-4 py-3", className)}>
      <div className="mb-3 flex items-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5 text-ai" />
        <span className="text-xs font-semibold text-ai">Alpha 时间轴</span>
        <span className="text-[10px] text-muted-foreground">
          每 15 分钟自动生成
        </span>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/[0.08]" />

        <div className="space-y-3">
          {blocks.map((block, index) => {
            const isLatest = index === blocks.length - 1;
            return (
              <div key={block.id} className="group relative pl-6">
                {/* Node dot */}
                <div
                  className={cn(
                    "absolute left-0 top-3 h-[15px] w-[15px] rounded-full border-2",
                    isLatest
                      ? "border-ai bg-ai/20"
                      : "border-white/[0.15] bg-background"
                  )}
                />

                {/* Card */}
                <button
                  onClick={() => onSeekToTime?.(block.startTime)}
                  className="w-full rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-left transition-colors hover:border-ai/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-muted-foreground/60">
                      {block.timeLabel}
                    </span>
                    {onSeekToTime && (
                      <span className="flex items-center gap-1 rounded-md bg-ai/10 px-1.5 py-0.5 text-[10px] font-medium text-ai opacity-0 transition-opacity group-hover:opacity-100">
                        <Play className="h-2.5 w-2.5" />
                        跳转
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-medium leading-snug">
                    {block.summary}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {block.mentionedCoins.map((coin) => (
                      <CoinBadge key={coin} symbol={coin} size="sm" />
                    ))}
                    <SentimentIndicator sentiment={block.sentiment} size="sm" />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {blocks.length === 0 && (
        <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
          直播刚开始，时间轴即将生成...
        </div>
      )}
    </div>
  );
}
