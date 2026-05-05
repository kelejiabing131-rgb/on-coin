"use client";

import { mockCognitiveProfile, mockWeeklyProfiles } from "@/data/mock-cognitive-profile";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Brain,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

export default function LogicScorePage() {
  const profile = mockCognitiveProfile;
  const currentScore = profile.dimensions.logic;
  const prevScore = profile.previousWeek?.logic || 0;
  const scoreDiff = currentScore - prevScore;
  const isUp = scoreDiff > 0;

  // 模拟评分明细
  const scoreBreakdown = [
    {
      category: "答题卡判断质量",
      score: 78,
      weight: 30,
      description: "基于你在答题卡中选择的理由是否合乎逻辑",
      trend: "up" as const,
    },
    {
      category: "观点一致性",
      score: 65,
      weight: 25,
      description: "你对同一币种的判断是否前后一致，还是经常反复",
      trend: "up" as const,
    },
    {
      category: "信息采纳多样性",
      score: 72,
      weight: 20,
      description: "你是否同时参考多个 KOL 的观点，而非只听一个人",
      trend: "stable" as const,
    },
    {
      category: "情绪干扰抵抗力",
      score: 68,
      weight: 15,
      description: "市场剧烈波动时，你的判断是否仍然理性",
      trend: "down" as const,
    },
    {
      category: "反思与纠错能力",
      score: 80,
      weight: 10,
      description: "判断错误后，你是否能正确归因并调整策略",
      trend: "up" as const,
    },
  ];

  // 模拟每周趋势
  const weeklyTrend = [
    { week: "第1周", score: 58 },
    { week: "第2周", score: 63 },
    { week: "第3周", score: 68 },
    { week: "第4周", score: 65 },
    { week: "上周", score: prevScore },
    { week: "本周", score: currentScore },
  ];
  const maxScore = Math.max(...weeklyTrend.map((w) => w.score));

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold">逻辑得分详情</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          衡量你做交易决策时的理性分析能力，基于多维度综合评估
        </p>
      </div>

      {/* 总分卡片 */}
      <GlassCard className="mb-8 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              当前逻辑得分
            </div>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-5xl font-bold text-success">{currentScore}</span>
              <span className="mb-1 text-lg text-muted-foreground">/ 100</span>
            </div>
          </div>
          <div className={cn(
            "flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-medium",
            isUp ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
          )}>
            {isUp ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
            较上周 {isUp ? "+" : ""}{scoreDiff} 分
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-success/60 to-success transition-all"
            style={{ width: `${currentScore}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <span>0 需要加强</span>
          <span>50 一般</span>
          <span>75 良好</span>
          <span>100 优秀</span>
        </div>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 评分构成 */}
        <div>
          <h2 className="mb-4 text-lg font-semibold">评分构成</h2>
          <div className="space-y-3">
            {scoreBreakdown.map((item) => (
              <GlassCard key={item.category} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{item.category}</span>
                    <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-muted-foreground">
                      权重 {item.weight}%
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold">{item.score}</span>
                    {item.trend === "up" && <TrendingUp className="h-3 w-3 text-success" />}
                    {item.trend === "down" && <TrendingDown className="h-3 w-3 text-destructive" />}
                    {item.trend === "stable" && <span className="text-xs text-muted-foreground">→</span>}
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{item.description}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      item.score >= 75 ? "bg-success" : item.score >= 50 ? "bg-primary" : "bg-destructive"
                    )}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* 趋势 + 分析 */}
        <div className="space-y-6">
          {/* 周趋势图 */}
          <GlassCard className="p-5">
            <h3 className="mb-4 font-semibold">近 6 周趋势</h3>
            <div className="flex items-end gap-2" style={{ height: 120 }}>
              {weeklyTrend.map((w, i) => {
                const height = (w.score / maxScore) * 100;
                const isCurrent = i === weeklyTrend.length - 1;
                return (
                  <div key={w.week} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[10px] font-mono text-muted-foreground">{w.score}</span>
                    <div
                      className={cn(
                        "w-full rounded-t transition-all",
                        isCurrent ? "bg-success" : "bg-success/30"
                      )}
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[9px] text-muted-foreground">{w.week}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* 为什么得分变化 */}
          <GlassCard className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ai" />
              <h3 className="font-semibold">为什么你的得分{isUp ? "提高" : "下降"}了？</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2 rounded-lg bg-success/5 p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                <div className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-success">得分提升因素：</span>
                  本周你在 BTC 双顶形态的判断中表现优秀，说明你的技术形态识别能力在增强。
                  同时，你开始参考多个 KOL 的观点再做判断，信息采纳多样性有所提升。
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-lg bg-destructive/5 p-3">
                <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" />
                <div className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-destructive">仍需改进：</span>
                  在 ETH 急跌 8% 时，你的情绪干扰抵抗力有所下降——你在短时间内改变了之前的看多判断。
                  市场波动时保持原有逻辑判断是提高得分的关键。
                </div>
              </div>
            </div>
          </GlassCard>

          {/* 如何提高 */}
          <GlassCard className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-yellow-400" />
              <h3 className="font-semibold">如何提高逻辑得分</h3>
            </div>
            <div className="space-y-2.5">
              {[
                "做判断前写下三条支持理由和三条反对理由",
                "市场剧烈波动时，给自己 10 分钟的冷静期再做决定",
                "每次改变观点时记录原因，看是基于新数据还是恐慌",
                "关注至少 3 个不同风格的 KOL，避免信息偏差",
                "每周回顾答题记录，找出判断失误的共同模式",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2 rounded-lg bg-white/[0.03] p-3">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-yellow-400/10 text-[10px] font-bold text-yellow-400">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-muted-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
