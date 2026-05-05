"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { mockStreams } from "@/data/mock-streams";
import { mockKOLs } from "@/data/mock-kols";
import type { CognitiveBlindSpot } from "@/data/mock-cognitive-explore";
import { Brain, Sparkles, Eye, ChevronRight, X, Users } from "lucide-react";

interface CognitiveExploreCardProps {
  blindSpot: CognitiveBlindSpot;
}

export function CognitiveExploreCard({ blindSpot }: CognitiveExploreCardProps) {
  const [dismissed, setDismissed] = useState(false);

  const stream = mockStreams.find((s) => s.id === blindSpot.relatedStreamId);
  const kol = stream ? mockKOLs.find((k) => k.id === stream.kolId) : null;

  if (dismissed) return null;

  return (
    <div className="ai-glow rounded-2xl p-5">
      {/* 标题栏 */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/15">
            <Brain className="h-4 w-4 text-ai" />
          </div>
          <div>
            <h3 className="text-sm font-bold">认知盲区发现</h3>
            <p className="text-[10px] text-muted-foreground">AI 基于你的持仓分析</p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1 text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 分析文案 */}
      <div className="mb-4 rounded-xl bg-white/[0.03] p-3">
        <div className="flex items-start gap-2">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ai" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            {blindSpot.reason}
          </p>
        </div>
      </div>

      {/* 推荐直播 */}
      {stream && kol && (
        <Link
          href={`/live/${stream.id}`}
          className="mb-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.08]"
        >
          <div className="flex h-12 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
            <Eye className="h-5 w-5 text-primary/60" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">{stream.title}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">
              {kol.displayName} · {kol.tradingStyle}
            </p>
            {stream.status === "live" && (
              <div className="mt-1 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-destructive live-indicator" />
                <span className="text-[10px] text-destructive">
                  {stream.viewerCount.toLocaleString()} 在看
                </span>
              </div>
            )}
          </div>
          <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground/40" />
        </Link>
      )}

      {/* 社交证据 */}
      <div className="mb-4 flex items-center gap-1.5 text-[11px] text-ai/70">
        <Users className="h-3 w-3" />
        {blindSpot.socialProof}
      </div>

      {/* 操作按钮 */}
      <div className="flex gap-2">
        <Link
          href={`/explore-topic/${blindSpot.topicId}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ai/15 py-2.5 text-sm font-medium text-ai transition-colors hover:bg-ai/25"
        >
          <Sparkles className="h-3.5 w-3.5" />
          AI 三分钟摘要
        </Link>
        {stream && (
          <Link
            href={`/live/${stream.id}`}
            className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            去看直播
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* 不感兴趣 */}
      <button
        onClick={() => setDismissed(true)}
        className="mt-3 w-full text-center text-[11px] text-muted-foreground/40 transition-colors hover:text-muted-foreground"
      >
        不感兴趣
      </button>
    </div>
  );
}
