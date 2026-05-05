"use client";

import { useParams } from "next/navigation";
import { mockStreamAnalytics } from "@/data/mock-stream-analytics";
import { mockStreams } from "@/data/mock-streams";
import { mockKOLs } from "@/data/mock-kols";
import { GlassCard } from "@/components/shared/glass-card";
import { SentimentIndicator } from "@/components/shared/sentiment-indicator";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Users,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Clock,
  BarChart3,
  Zap,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

export default function StreamReviewPage() {
  const params = useParams();
  const analytics = mockStreamAnalytics;
  const stream = mockStreams.find((s) => s.id === params.streamId) || mockStreams[0];
  const kol = mockKOLs.find((k) => k.id === stream.kolId);

  const maxViewers = Math.max(...analytics.timeline.map((t) => t.viewerCount));

  const formatTimestamp = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    return `${m} 分钟`;
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <Link href="/home" className="rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">直播复盘</h1>
          <p className="text-sm text-muted-foreground">{stream.title}</p>
        </div>
        <span className="ml-auto rounded-full bg-ai/10 px-3 py-1 text-xs text-ai">
          <Sparkles className="mr-1 inline h-3 w-3" />
          AI 分析
        </span>
      </div>

      {/* Stats Overview */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            峰值观众
          </div>
          <div className="mt-1 text-2xl font-bold">{formatNumber(analytics.peakViewers)}</div>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            平均观众
          </div>
          <div className="mt-1 text-2xl font-bold">{formatNumber(analytics.averageViewers)}</div>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MessageSquare className="h-3.5 w-3.5" />
            总消息数
          </div>
          <div className="mt-1 text-2xl font-bold">{formatNumber(analytics.totalMessages)}</div>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            直播时长
          </div>
          <div className="mt-1 text-2xl font-bold">45 分</div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <BarChart3 className="h-5 w-5 text-primary" />
              观众数据时间线
            </h2>

            {/* Chart (simplified bar representation) */}
            <div className="mb-6 flex items-end gap-1" style={{ height: 200 }}>
              {analytics.timeline.map((event, i) => {
                const height = (event.viewerCount / maxViewers) * 100;
                const isSpike = event.type === "viewer_spike";
                const isDrop = event.type === "viewer_drop";

                return (
                  <div key={i} className="group relative flex-1">
                    <div
                      className={cn(
                        "rounded-t transition-all",
                        isSpike ? "bg-success/60" : isDrop ? "bg-destructive/40" : "bg-primary/40"
                      )}
                      style={{ height: `${height}%` }}
                    />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded-lg bg-card/95 p-2 text-xs shadow-xl backdrop-blur group-hover:block" style={{ minWidth: 150 }}>
                      <div className="font-medium">{formatTimestamp(event.timestamp)}</div>
                      <div className="text-muted-foreground">{event.description}</div>
                      <div className="mt-1 font-mono text-primary">{formatNumber(event.viewerCount)} 人</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Timeline events */}
            <div className="space-y-3">
              {analytics.timeline.map((event, i) => {
                const icons = {
                  topic_change: Clock,
                  viewer_spike: TrendingUp,
                  viewer_drop: TrendingDown,
                  high_engagement: Zap,
                };
                const colors = {
                  topic_change: "text-muted-foreground",
                  viewer_spike: "text-success",
                  viewer_drop: "text-destructive",
                  high_engagement: "text-yellow-400",
                };
                const Icon = icons[event.type];

                return (
                  <div key={i} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/[0.03]">
                    <span className="w-14 flex-shrink-0 text-xs text-muted-foreground font-mono">
                      {formatTimestamp(event.timestamp)}
                    </span>
                    <Icon className={cn("h-4 w-4 flex-shrink-0", colors[event.type])} />
                    <span className="text-sm">{event.description}</span>
                    <span className="ml-auto font-mono text-xs text-muted-foreground">
                      {formatNumber(event.viewerCount)}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Content Segments */}
        <div className="space-y-4">
          <GlassCard className="p-5">
            <h3 className="mb-3 font-semibold">内容段落分析</h3>
            <div className="space-y-3">
              {analytics.contentSegments.map((seg, i) => (
                <div key={i} className="rounded-lg bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(seg.startTime)} - {formatTimestamp(seg.endTime)}
                    </span>
                    <SentimentIndicator sentiment={seg.sentiment} />
                  </div>
                  <div className="mt-1 text-sm font-medium">{seg.topic}</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>互动指数</span>
                      <span className="font-mono">{seg.engagementScore}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          seg.engagementScore > 80 ? "bg-success" : seg.engagementScore > 60 ? "bg-primary" : "bg-muted-foreground"
                        )}
                        style={{ width: `${seg.engagementScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* AI Insights */}
          <GlassCard className="p-5">
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Sparkles className="h-4 w-4 text-ai" />
              AI 洞察
            </h3>
            <div className="space-y-3 text-xs leading-relaxed text-muted-foreground">
              <div className="rounded-lg bg-success/5 p-3">
                <p className="mb-1 font-medium text-success">表现亮点</p>
                <p>「BTC 价格预测」段落互动指数最高（95%），观众峰值出现在此。建议增加类似的明确预测性内容。</p>
              </div>
              <div className="rounded-lg bg-destructive/5 p-3">
                <p className="mb-1 font-medium text-destructive">需要改进</p>
                <p>Q&A 环节观众流失明显（-32%）。建议将问答融入主题讨论中，而非集中在最后。</p>
              </div>
              <div className="rounded-lg bg-ai/5 p-3">
                <p className="mb-1 font-medium text-ai">建议</p>
                <p>ETH 分析时观众下降，但山寨币话题带回部分观众。建议直接从 BTC 过渡到山寨币，保持观众兴趣。</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
