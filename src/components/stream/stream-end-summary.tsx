"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Trophy,
  Target,
  Brain,
  TrendingUp,
  Sparkles,
  X,
  ChevronRight,
  Flame,
  Star,
  ArrowUp,
  Users,
} from "lucide-react";
import Link from "next/link";

interface StreamEndSummaryProps {
  visible: boolean;
  onClose: () => void;
  streamTitle?: string;
  kolName?: string;
}

export function StreamEndSummary({ visible, onClose, streamTitle = "BTC 周线分析与操作建议", kolName = "加密之王" }: StreamEndSummaryProps) {
  if (!visible) return null;

  // 模拟数据
  const summary = {
    duration: 47,
    quizTotal: 5,
    quizCorrect: 3,
    accuracy: 60,
    xpEarned: 120,
    logicBefore: 70,
    logicAfter: 72,
    technicalBefore: 65,
    technicalAfter: 66,
    beatPercent: 78,
    keyInsights: [
      "双顶形态确认后的回调幅度通常在 12-18%",
      "RSI 顶背离需要配合成交量缩量来确认",
      "支撑位判断应该结合多个时间周期",
    ],
    streakDays: 8,
    nextMilestone: "连续答对 5 题 → 解锁「精准打击」成就",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* 弹窗内容 */}
      <div className="relative w-full max-w-md animate-fade-in overflow-hidden rounded-3xl border border-white/[0.08] bg-card shadow-2xl">
        {/* 顶部渐变装饰 */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />

        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative p-6">
          {/* 标题 */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20">
              <Trophy className="h-7 w-7 text-yellow-400" />
            </div>
            <h2 className="text-lg font-bold">直播结束 · 本场总结</h2>
            <p className="mt-1 text-xs text-muted-foreground">{kolName}「{streamTitle}」· {summary.duration} 分钟</p>
          </div>

          {/* 核心成绩 */}
          <div className="mb-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/[0.04] p-3 text-center">
              <Target className="mx-auto h-4 w-4 text-primary" />
              <div className="mt-1.5 text-xl font-bold">{summary.quizCorrect}/{summary.quizTotal}</div>
              <div className="text-[9px] text-muted-foreground">答题正确</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] p-3 text-center">
              <Sparkles className="mx-auto h-4 w-4 text-yellow-400" />
              <div className="mt-1.5 text-xl font-bold text-yellow-400">+{summary.xpEarned}</div>
              <div className="text-[9px] text-muted-foreground">经验值</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] p-3 text-center">
              <Users className="mx-auto h-4 w-4 text-success" />
              <div className="mt-1.5 text-xl font-bold text-success">{summary.beatPercent}%</div>
              <div className="text-[9px] text-muted-foreground">超过用户</div>
            </div>
          </div>

          {/* 认知得分变化 */}
          <div className="mb-5 rounded-xl bg-white/[0.03] p-4">
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold">
              <Brain className="h-3.5 w-3.5 text-ai" />
              认知得分变化
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">逻辑得分</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground/50">{summary.logicBefore}</span>
                  <ArrowUp className="h-3 w-3 text-success" />
                  <span className="text-xs font-bold text-success">{summary.logicAfter}</span>
                  <span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[9px] text-success">
                    +{summary.logicAfter - summary.logicBefore}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">技术分析</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground/50">{summary.technicalBefore}</span>
                  <ArrowUp className="h-3 w-3 text-success" />
                  <span className="text-xs font-bold text-success">{summary.technicalAfter}</span>
                  <span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[9px] text-success">
                    +{summary.technicalAfter - summary.technicalBefore}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 本场学到 */}
          <div className="mb-5 rounded-xl bg-ai/5 p-4">
            <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-ai" />
              本场关键收获
            </h3>
            <div className="space-y-1.5">
              {summary.keyInsights.map((insight, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-ai" />
                  <p className="text-[11px] leading-relaxed text-muted-foreground">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 连续学习 + 下一个里程碑 */}
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-orange-400/5 p-3">
            <Flame className="h-5 w-5 flex-shrink-0 text-orange-400" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium">
                连续学习 <span className="text-orange-400">{summary.streakDays} 天</span>！
              </div>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{summary.nextMilestone}</p>
            </div>
          </div>

          {/* 拓展认知边界 */}
          <div className="mb-5 rounded-xl border border-ai/10 bg-ai/5 p-4">
            <div className="mb-2 flex items-center gap-1.5">
              <Brain className="h-3.5 w-3.5 text-ai" />
              <span className="text-xs font-semibold">拓展你的认知边界</span>
            </div>
            <p className="mb-3 text-[11px] leading-relaxed text-muted-foreground">
              你今天学习了 BTC 技术分析，这位 KOL 也提到了链上巨鲸动向对行情的影响。链上数据分析是你认知版图中的空白区域。
            </p>
            <Link
              href="/explore-topic/onchain"
              className="flex items-center gap-1.5 text-xs font-medium text-ai transition-colors hover:text-ai/80"
            >
              <Sparkles className="h-3 w-3" />
              了解链上数据分析 · AI 速览
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <Link
              href="/profile"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
            >
              查看认知画像
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={onClose}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              继续探索
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
