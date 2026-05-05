"use client";

import type { CatchUpData } from "@/types/timeline";
import { CoinBadge } from "@/components/shared/coin-badge";
import { SentimentIndicator } from "@/components/shared/sentiment-indicator";
import { Sparkles, ChevronRight, X } from "lucide-react";

interface CatchUpCardProps {
  data: CatchUpData;
  onViewTimeline: () => void;
  onDismiss: () => void;
}

export function CatchUpCard({ data, onViewTimeline, onDismiss }: CatchUpCardProps) {
  return (
    <div className="mx-3 my-3 animate-slide-up">
      <div className="relative overflow-hidden rounded-xl border border-ai/20 bg-ai/[0.06]">
        {/* AI label bar */}
        <div className="flex items-center gap-1.5 bg-ai/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ai">
          <Sparkles className="h-3 w-3" />
          AI 智能追赶
        </div>

        {/* Close button */}
        <button
          onClick={onDismiss}
          className="absolute right-2 top-1.5 rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-white/[0.1] hover:text-foreground"
        >
          <X className="h-3 w-3" />
        </button>

        <div className="p-3">
          <p className="text-sm font-medium">
            {"⏰ 你错过了前 " + data.missedMinutes + " 分钟"}
          </p>

          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {data.summary}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {data.highlightCoins.map((coin) => (
              <CoinBadge key={coin} symbol={coin} size="sm" />
            ))}
            <SentimentIndicator sentiment={data.overallSentiment} size="sm" />
          </div>

          <button
            onClick={onViewTimeline}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-ai/20 py-2 text-xs font-bold text-ai transition-all hover:bg-ai/30"
          >
            查看完整时间轴
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
