"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";
import {
  Trophy,
  Target,
  Brain,
  TrendingUp,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Flame,
  CheckCircle2,
  XCircle,
  Zap,
} from "lucide-react";

interface SessionGain {
  type: "quiz_correct" | "quiz_wrong" | "insight" | "streak";
  text: string;
  xp: number;
  timestamp: string;
}

interface SessionGainsPanelProps {
  className?: string;
}

export function SessionGainsPanel({ className }: SessionGainsPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  // 模拟本场直播收获数据
  const sessionDuration = 34; // minutes
  const quizAnswered = 3;
  const quizCorrect = 2;
  const xpEarned = 85;
  const logicDelta = +2;
  const technicalDelta = +1;

  const gains: SessionGain[] = [
    { type: "quiz_correct", text: "正确判断 BTC 双顶形态方向", xp: 25, timestamp: "5 分钟前" },
    { type: "insight", text: "学到新概念：RSI 顶背离", xp: 15, timestamp: "12 分钟前" },
    { type: "quiz_wrong", text: "ETH 支撑位判断失误（AI 已解释原因）", xp: 10, timestamp: "18 分钟前" },
    { type: "quiz_correct", text: "正确预测 SOL 突破阻力位", xp: 25, timestamp: "25 分钟前" },
    { type: "streak", text: "连续答对 2 题！", xp: 10, timestamp: "25 分钟前" },
  ];

  const accuracyPercent = quizAnswered > 0 ? Math.round((quizCorrect / quizAnswered) * 100) : 0;

  return (
    <GlassCard className={cn("overflow-hidden", className)}>
      {/* 头部 - 始终可见 */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-white/[0.02]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/10">
            <Zap className="h-4 w-4 text-ai" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">本场学习收获</h3>
            <p className="text-[10px] text-muted-foreground">已观看 {sessionDuration} 分钟</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full bg-yellow-400/10 px-2.5 py-1 text-xs font-bold text-yellow-400">
            +{xpEarned} XP
          </div>
          {collapsed ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* 展开内容 */}
      <div
        className={cn(
          "transition-all duration-300",
          collapsed ? "max-h-0 overflow-hidden" : "max-h-[600px]"
        )}
      >
        {/* 核心指标 */}
        <div className="grid grid-cols-3 gap-3 px-4 pb-4">
          <div className="rounded-xl bg-white/[0.03] p-3 text-center">
            <Target className="mx-auto h-4 w-4 text-primary" />
            <div className="mt-1 text-lg font-bold">{accuracyPercent}%</div>
            <div className="text-[9px] text-muted-foreground">本场准确率</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] p-3 text-center">
            <Brain className="mx-auto h-4 w-4 text-success" />
            <div className="mt-1 text-lg font-bold text-success">+{logicDelta}</div>
            <div className="text-[9px] text-muted-foreground">逻辑分变化</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] p-3 text-center">
            <TrendingUp className="mx-auto h-4 w-4 text-secondary" />
            <div className="mt-1 text-lg font-bold text-secondary">+{technicalDelta}</div>
            <div className="text-[9px] text-muted-foreground">技术分变化</div>
          </div>
        </div>

        {/* 答题进度条 */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>答题 {quizCorrect}/{quizAnswered} 正确</span>
            <span>{accuracyPercent}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-success"
              style={{ width: `${accuracyPercent}%` }}
            />
          </div>
        </div>

        {/* 收获时间线 */}
        <div className="border-t border-white/[0.04] px-4 py-3">
          <div className="mb-2 text-[10px] font-medium text-muted-foreground">收获记录</div>
          <div className="space-y-2">
            {gains.map((gain, i) => (
              <div key={i} className="flex items-start gap-2.5">
                {gain.type === "quiz_correct" && (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-success" />
                )}
                {gain.type === "quiz_wrong" && (
                  <XCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-destructive" />
                )}
                {gain.type === "insight" && (
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ai" />
                )}
                {gain.type === "streak" && (
                  <Flame className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-orange-400" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-snug text-muted-foreground">{gain.text}</p>
                  <span className="text-[9px] text-muted-foreground/50">{gain.timestamp}</span>
                </div>
                <span className="flex-shrink-0 text-[10px] font-medium text-yellow-400">+{gain.xp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 底部 AI 鼓励 */}
        <div className="border-t border-white/[0.04] px-4 py-3">
          <div className="flex items-start gap-2 rounded-lg bg-ai/5 p-2.5">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ai" />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              本场直播你的技术分析判断力有明显提升！继续保持，
              再答对 1 题就能解锁<span className="font-medium text-ai">「精准打击」</span>成就。
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
