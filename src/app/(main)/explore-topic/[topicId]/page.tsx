"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { mockTopicSummaries } from "@/data/mock-cognitive-explore";
import { mockClips } from "@/data/mock-clips";
import { coinMap } from "@/data/mock-coins";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ArrowLeft,
  Sparkles,
  BookOpen,
  Flame,
  Lightbulb,
  Film,
  Play,
  Clock,
  Eye,
  Heart,
  Check,
} from "lucide-react";

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function ExploreTopicPage() {
  const params = useParams();
  const router = useRouter();
  const topicId = params.topicId as string;
  const topic = mockTopicSummaries[topicId];
  const [following, setFollowing] = useState(false);

  if (!topic) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">主题不存在</p>
      </div>
    );
  }

  const relatedClips = topic.relatedClipIds
    .map((id) => mockClips.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <div className="p-6 md:p-8">
      {/* 顶部导航 */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-ai" />
            <h1 className="text-lg font-bold">{topic.title} · AI 速览</h1>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            AI 为你生成的 3 分钟速览，帮助你快速了解新赛道
          </p>
        </div>
      </div>

      {/* 什么是 XX */}
      <GlassCard className="mb-4 p-5">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">什么是{topic.title.replace(" 赛道", "")}？</h2>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {topic.whatIsIt}
        </p>
      </GlassCard>

      {/* 为什么现在火了 */}
      <GlassCard className="mb-4 p-5">
        <div className="mb-3 flex items-center gap-2">
          <Flame className="h-4 w-4 text-orange-400" />
          <h2 className="text-sm font-semibold">为什么现在火了？</h2>
        </div>
        <div className="space-y-3">
          {topic.whyNow.map((point, i) => (
            <div key={i} className="flex gap-3">
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange-400/15 text-[10px] font-bold text-orange-400">
                {i + 1}
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {point}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 和你已有认知的关联 */}
      <GlassCard className="ai-glow mb-4 p-5">
        <div className="mb-3 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-ai" />
          <h2 className="text-sm font-semibold">和你已有认知的关联</h2>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {topic.connectionToUser}
        </p>
        {/* 相关币种 */}
        <div className="mt-3 flex gap-2">
          {topic.relatedCoinSymbols.map((symbol) => {
            const coin = coinMap[symbol];
            return (
              <span
                key={symbol}
                className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                style={{
                  backgroundColor: `${coin?.color || "#666"}15`,
                  color: coin?.color || "#666",
                }}
              >
                {symbol}
              </span>
            );
          })}
        </div>
      </GlassCard>

      {/* 相关切片 */}
      {relatedClips.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <Film className="h-4 w-4 text-secondary" />
            <h2 className="text-sm font-semibold">相关切片</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {relatedClips.map((clip) => clip && (
              <GlassCard key={clip.id} className="overflow-hidden" hover>
                {/* 缩略图 */}
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                  <Play className="h-6 w-6 text-white/40" />
                  <span className="absolute bottom-1 right-1 rounded bg-black/60 px-1 py-0.5 text-[9px] text-white">
                    {formatDuration(clip.duration)}
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-2 text-[11px] font-medium leading-tight">
                    {clip.title}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <Eye className="h-2.5 w-2.5" />
                      {clip.viewCount > 1000
                        ? `${(clip.viewCount / 1000).toFixed(1)}k`
                        : clip.viewCount}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Heart className="h-2.5 w-2.5" />
                      {clip.likeCount}
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* 底部操作 */}
      <div className="flex gap-3">
        <button
          onClick={() => setFollowing(!following)}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all",
            following
              ? "bg-success/15 text-success"
              : "bg-ai/15 text-ai hover:bg-ai/25"
          )}
        >
          {following ? (
            <>
              <Check className="h-4 w-4" />
              已关注该赛道
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              关注该赛道
            </>
          )}
        </button>
        <button
          onClick={() => router.back()}
          className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-6 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          暂时不了
        </button>
      </div>
    </div>
  );
}
