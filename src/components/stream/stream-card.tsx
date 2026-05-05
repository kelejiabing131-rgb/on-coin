"use client";

import { useState } from "react";
import Link from "next/link";
import { cn, formatNumber, timeAgo } from "@/lib/utils";
import { Stream, KOL } from "@/types";
import { CoinBadge } from "@/components/shared/coin-badge";
import { Eye, Clock, Sparkles } from "lucide-react";

interface StreamCardProps {
  stream: Stream;
  kol?: KOL;
}

export function StreamCard({ stream, kol }: StreamCardProps) {
  const isLive = stream.status === "live";
  const isUpcoming = stream.status === "upcoming";
  const [showAI, setShowAI] = useState(false);

  return (
    <Link href={`/live/${stream.id}`}>
      <div className={cn(
        "group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.1] hover:bg-white/[0.04] hover:shadow-xl hover:shadow-black/20",
        showAI && "z-50"
      )}>
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-gradient-to-br from-white/[0.04] to-white/[0.02]">
          {/* Placeholder gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />

          {/* Live badge */}
          {isLive && (
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-destructive/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-white live-indicator" />
              LIVE
            </div>
          )}

          {isUpcoming && (
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Clock className="h-3 w-3" />
              即将开始
            </div>
          )}

          {/* 右下角标签组：AI 简介 + 观看人数 */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
            {kol?.aiSummary && (
              <div
                className="relative z-20"
                onMouseEnter={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowAI(true);
                }}
                onMouseLeave={() => setShowAI(false)}
              >
                <div className="flex items-center gap-1 rounded-md bg-ai/20 px-2 py-1 text-[10px] font-medium text-ai backdrop-blur-sm transition-all hover:bg-ai/30">
                  <Sparkles className="h-3 w-3" />
                  AI 简介
                </div>
              </div>
            )}
            {isLive && (
              <div className="flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm">
                <Eye className="h-3 w-3" />
                {formatNumber(stream.viewerCount)}
              </div>
            )}
          </div>

          {/* KOL avatar overlay */}
          {kol && (
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <div className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/60 to-secondary/60 text-xs font-bold ring-2",
                isLive ? "ring-success" : "ring-white/20"
              )}>
                {kol.displayName[0]}
              </div>
            </div>
          )}
        </div>

        {/* AI 悬浮卡片 — 放在卡片外层避免 overflow-hidden 裁剪 */}
        {kol?.aiSummary && showAI && (
          <div
            className="absolute right-3 z-30 w-72 rounded-xl border border-ai/20 bg-[#0e1117]/95 p-4 shadow-2xl shadow-ai/5 backdrop-blur-xl"
            style={{ top: "calc(56.25% + 0.5rem)" }}
            onMouseEnter={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowAI(true);
            }}
            onMouseLeave={() => setShowAI(false)}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            {/* 三角箭头（上方） */}
            <div className="absolute -top-1.5 right-4 h-3 w-3 rotate-45 border-l border-t border-ai/20 bg-[#0e1117]/95" />

            {/* 头部 */}
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-ai/15">
                <Sparkles className="h-3 w-3 text-ai" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-ai">
                AI 内容分析
              </span>
            </div>

            {/* KOL 名 + 一句话 */}
            <div className="mt-3">
              <div className="text-sm font-medium">{kol.displayName}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {kol.aiSummary.oneLiner}
              </p>
            </div>

            {/* 分析维度占比条 */}
            <div className="mt-3 space-y-1.5">
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                内容构成
              </div>
              {kol.aiSummary.dimensions.map((dim) => (
                <div key={dim.label} className="flex items-center gap-2">
                  <span className="w-14 flex-shrink-0 text-[11px] text-muted-foreground">
                    {dim.label}
                  </span>
                  <div className="flex-1 overflow-hidden rounded-full bg-white/[0.06] h-1.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ai/60 to-ai/30"
                      style={{ width: `${dim.percentage}%` }}
                    />
                  </div>
                  <span className="w-7 text-right text-[10px] text-muted-foreground/60">
                    {dim.percentage}%
                  </span>
                </div>
              ))}
            </div>

            {/* 近期话题 */}
            <div className="mt-3">
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                近期话题
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {kol.aiSummary.recentTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* 适合人群 */}
            <div className="mt-3 rounded-lg bg-ai/[0.06] px-3 py-2">
              <span className="text-[10px] text-ai/80">
                适合：{kol.aiSummary.suitableFor}
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug group-hover:text-foreground">
            {stream.title}
          </h3>

          {kol && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{kol.displayName}</span>
              {kol.isVerified && (
                <span className="text-[10px] text-primary">✓</span>
              )}
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5">
            {stream.tags.slice(0, 3).map((tag) => (
              <CoinBadge key={tag} symbol={tag} />
            ))}
          </div>

          {!isLive && !isUpcoming && (
            <div className="mt-2 text-xs text-muted-foreground/60">
              {timeAgo(stream.startedAt)}
            </div>
          )}

          {isUpcoming && (
            <div className="mt-2 text-xs text-primary/80">
              {new Date(stream.startedAt).toLocaleString("zh-CN", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
