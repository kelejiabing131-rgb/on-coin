"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { mockKOLs } from "@/data/mock-kols";
import { mockStreams } from "@/data/mock-streams";
import { mockClips } from "@/data/mock-clips";
import { StreamCard } from "@/components/stream/stream-card";
import { CoinBadge } from "@/components/shared/coin-badge";
import { GlassCard } from "@/components/shared/glass-card";
import { cn, formatNumber } from "@/lib/utils";
import {
  Users,
  Target,
  Radio,
  Sparkles,
  Calendar,
  Play,
  Scissors,
  Film,
  Eye,
  Heart,
  Clock,
} from "lucide-react";
import { mockTrustData } from "@/data/mock-trust-hub";
import { SeasonalScorecard } from "@/components/ai/trust-hub/seasonal-scorecard";
import { ProofOfTradeBadge } from "@/components/ai/trust-hub/proof-of-trade-badge";
import type { KOLClip } from "@/data/mock-clips";

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatTimeAgo(isoString: string) {
  const diff = Date.now() - new Date(isoString).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "刚刚";
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}天前`;
  return `${Math.floor(days / 30)}个月前`;
}

function ClipCard({ clip }: { clip: KOLClip }) {
  const isClip = clip.type === "clip";

  return (
    <GlassCard hover className="overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
            <Play className="h-4 w-4 text-white" />
          </div>
        </div>
        {/* Duration */}
        <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
          {formatDuration(clip.duration)}
        </div>
        {/* Type badge */}
        <div className={cn(
          "absolute left-2 top-2 flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium",
          isClip ? "bg-orange-400/90 text-white" : "bg-primary/90 text-white"
        )}>
          {isClip ? <Scissors className="h-2.5 w-2.5" /> : <Film className="h-2.5 w-2.5" />}
          {isClip ? "直播切片" : "原创"}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug">{clip.title}</h3>
        {isClip && clip.sourceStreamTitle && (
          <p className="mt-1 truncate text-[10px] text-orange-400/70">
            来自: {clip.sourceStreamTitle}
          </p>
        )}
        <div className="mt-2 flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {formatNumber(clip.viewCount)}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="h-3 w-3" />
            {formatNumber(clip.likeCount)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatTimeAgo(clip.publishedAt)}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {clip.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/[0.04] px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

type ContentTab = "streams" | "clips";

export default function KOLProfilePage() {
  const params = useParams();
  const kol = mockKOLs.find((k) => k.id === params.kolId);
  const kolStreams = mockStreams.filter((s) => s.kolId === params.kolId);
  const kolClips = mockClips.filter((c) => c.kolId === params.kolId);
  const kolTrust = kol ? mockTrustData[kol.id] : undefined;

  const [contentTab, setContentTab] = useState<ContentTab>("streams");

  if (!kol) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">KOL 不存在</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      {/* Profile Header */}
      <div className="mb-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
        <div className="flex flex-col items-start gap-6 sm:flex-row">
          {/* Avatar */}
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/40 text-3xl font-bold">
              {kol.displayName[0]}
            </div>
            {kol.isLive && (
              <div className="absolute -bottom-1 -right-1 flex items-center gap-1 rounded-full bg-success px-2 py-0.5 text-[10px] font-medium text-white">
                <Radio className="h-2.5 w-2.5" />
                直播中
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{kol.displayName}</h1>
              {kol.isVerified && <span className="text-primary">✓</span>}
              {kolTrust && <ProofOfTradeBadge trustData={kolTrust} />}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">@{kol.username}</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{kol.bio}</p>

            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {kol.focusCoins.map((coin) => (
                <CoinBadge key={coin} symbol={coin} size="md" />
              ))}
            </div>

            {/* Stats */}
            <div className="mt-4 flex flex-wrap gap-6 text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span className="font-medium text-foreground">{formatNumber(kol.followers)}</span> 粉丝
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Target className="h-4 w-4" />
                <span className="font-medium text-foreground">{kol.accuracy}%</span> 准确率
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="font-medium text-foreground">{kol.totalStreams}</span> 场直播
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Film className="h-4 w-4" />
                <span className="font-medium text-foreground">{kolClips.length}</span> 个作品
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90">
              关注
            </button>
          </div>
        </div>

        {/* AI Summary */}
        <div className="mt-6 rounded-xl border border-ai/10 bg-ai/5 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ai">
            <Sparkles className="h-3 w-3" />
            AI 分析摘要
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {kol.displayName}是一位专注于{kol.focusCoins.join("、")}的{kol.tradingStyle}类型 KOL。
            粉丝群体主要为{kol.accuracy > 65 ? "中高级" : "入门级"}交易者。
            近期直播内容偏向{kol.tags.slice(0, 2).join("和")}分析。
            观点准确率{kol.accuracy}%，在同类 KOL 中{kol.accuracy > 70 ? "表现优秀" : "处于中等水平"}。
          </p>
        </div>

        {/* Trust Hub Scorecard */}
        {kolTrust && (
          <div className="mt-4">
            <SeasonalScorecard trustData={kolTrust} defaultExpanded />
          </div>
        )}
      </div>

      {/* Content Tabs */}
      <div className="mb-6 flex gap-1 rounded-xl bg-white/[0.03] p-1">
        {[
          { key: "streams" as const, label: "直播", icon: Radio, count: kolStreams.length },
          { key: "clips" as const, label: "作品", icon: Film, count: kolClips.length },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setContentTab(t.key)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-medium transition-all",
              contentTab === t.key
                ? "bg-white/[0.08] text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
            <span className="text-xs text-muted-foreground">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {contentTab === "streams" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kolStreams.map((stream) => (
            <StreamCard key={stream.id} stream={stream} kol={kol} />
          ))}
          {kolStreams.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              暂无直播记录
            </p>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kolClips.map((clip) => (
            <ClipCard key={clip.id} clip={clip} />
          ))}
          {kolClips.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              暂无作品
            </p>
          )}
        </div>
      )}
    </div>
  );
}
