"use client";

import { mockCognitiveProfile, mockWeeklyProfiles } from "@/data/mock-cognitive-profile";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  Brain,
  Target,
  Sparkles,
  Users,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Flame,
  Trophy,
  Zap,
  LineChart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function GrowthDashboardPage() {
  const profile = mockCognitiveProfile;

  // 模拟准确率周趋势
  const accuracyTrend = [
    { week: "W1", value: 42 },
    { week: "W2", value: 48 },
    { week: "W3", value: 45 },
    { week: "W4", value: 55 },
    { week: "W5", value: 52 },
    { week: "W6", value: 58 },
    { week: "W7", value: 63 },
    { week: "W8", value: 60 },
    { week: "W9", value: 65 },
    { week: "W10", value: 68 },
    { week: "W11", value: 66 },
    { week: "W12", value: 72 },
  ];
  const maxAccuracy = Math.max(...accuracyTrend.map((w) => w.value));
  const minAccuracy = Math.min(...accuracyTrend.map((w) => w.value));
  const accuracyRange = maxAccuracy - minAccuracy;

  // 模拟认知画像维度历史变化
  const dimensionHistory = [
    { key: "logic", label: "逻辑", current: profile.dimensions.logic, start: 48, color: "text-success", bg: "bg-success" },
    { key: "emotion", label: "情绪", current: profile.dimensions.emotion, start: 75, color: "text-destructive", bg: "bg-destructive" },
    { key: "macro", label: "宏观", current: profile.dimensions.macro, start: 30, color: "text-primary", bg: "bg-primary" },
    { key: "technical", label: "技术", current: profile.dimensions.technical, start: 35, color: "text-secondary", bg: "bg-secondary" },
    { key: "contrarian", label: "逆向", current: profile.dimensions.contrarian, start: 40, color: "text-yellow-400", bg: "bg-yellow-400" },
    { key: "momentum", label: "趋势", current: profile.dimensions.momentum, start: 50, color: "text-orange-400", bg: "bg-orange-400" },
  ];

  // 和平台平均对比
  const platformAvg = {
    accuracy: 51,
    logic: 55,
    technical: 52,
    streakDays: 5,
  };

  const userStats = {
    accuracy: 72,
    logic: profile.dimensions.logic,
    technical: profile.dimensions.technical,
    streakDays: 23,
  };

  const comparisons = [
    { label: "答题准确率", user: userStats.accuracy, avg: platformAvg.accuracy, suffix: "%" },
    { label: "逻辑得分", user: userStats.logic, avg: platformAvg.logic, suffix: "" },
    { label: "技术分析", user: userStats.technical, avg: platformAvg.technical, suffix: "" },
    { label: "学习天数", user: userStats.streakDays, avg: platformAvg.streakDays, suffix: " 天" },
  ];

  // 模拟收益对比：自己判断 vs AI 建议
  const profitComparison = [
    { week: "W1", userProfit: -120, aiProfit: 80 },
    { week: "W2", userProfit: 200, aiProfit: 150 },
    { week: "W3", userProfit: -80, aiProfit: 60 },
    { week: "W4", userProfit: 150, aiProfit: 220 },
    { week: "W5", userProfit: -200, aiProfit: -50 },
    { week: "W6", userProfit: 300, aiProfit: 280 },
    { week: "W7", userProfit: 50, aiProfit: 180 },
    { week: "W8", userProfit: -150, aiProfit: 100 },
    { week: "W9", userProfit: 250, aiProfit: 310 },
    { week: "W10", userProfit: 180, aiProfit: 260 },
    { week: "W11", userProfit: -50, aiProfit: 120 },
    { week: "W12", userProfit: 350, aiProfit: 400 },
  ];

  const userTotalProfit = profitComparison.reduce((sum, w) => sum + w.userProfit, 0);
  const aiTotalProfit = profitComparison.reduce((sum, w) => sum + w.aiProfit, 0);
  const profitDiff = aiTotalProfit - userTotalProfit;
  const maxProfit = Math.max(...profitComparison.flatMap((w) => [w.userProfit, w.aiProfit]));
  const minProfit = Math.min(...profitComparison.flatMap((w) => [w.userProfit, w.aiProfit]));
  const profitRange = maxProfit - minProfit;

  // 累计收益
  let userCumulative = 0;
  let aiCumulative = 0;
  const cumulativeData = profitComparison.map((w) => {
    userCumulative += w.userProfit;
    aiCumulative += w.aiProfit;
    return { week: w.week, user: userCumulative, ai: aiCumulative };
  });
  const maxCum = Math.max(...cumulativeData.flatMap((d) => [d.user, d.ai]));
  const minCum = Math.min(...cumulativeData.flatMap((d) => [d.user, d.ai]));
  const cumRange = maxCum - minCum || 1;

  // 里程碑
  const milestones = [
    { icon: Target, label: "首次答题", date: "12 周前", done: true },
    { icon: Flame, label: "连续 7 天学习", date: "9 周前", done: true },
    { icon: Trophy, label: "准确率突破 60%", date: "5 周前", done: true },
    { icon: Brain, label: "逻辑得分突破 70", date: "2 周前", done: true },
    { icon: Zap, label: "准确率突破 80%", date: "目标", done: false },
    { icon: TrendingUp, label: "全维度均超平台平均", date: "目标", done: false },
  ];

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold">我的成长</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          追踪你的判断力提升轨迹，每一场直播都是进步
        </p>
      </div>

      {/* 成长概览 */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <GlassCard className="p-4 text-center">
          <div className="text-2xl font-bold text-primary">72%</div>
          <div className="mt-1 text-[10px] text-muted-foreground">当前准确率</div>
          <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-success">
            <ArrowUp className="h-3 w-3" />
            较首周 +30%
          </div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-2xl font-bold text-success">{profile.dimensions.logic}</div>
          <div className="mt-1 text-[10px] text-muted-foreground">逻辑得分</div>
          <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-success">
            <ArrowUp className="h-3 w-3" />
            较首周 +{profile.dimensions.logic - 48}
          </div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">156</div>
          <div className="mt-1 text-[10px] text-muted-foreground">累计答题</div>
          <div className="mt-1 text-[10px] text-muted-foreground">正确 112 题</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-400">Top 22%</div>
          <div className="mt-1 text-[10px] text-muted-foreground">平台排名</div>
          <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-success">
            <ArrowUp className="h-3 w-3" />
            上升 15 位
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 准确率趋势 */}
        <GlassCard className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">判断准确率趋势</h3>
          </div>

          {/* SVG 折线图 */}
          <div className="relative" style={{ height: 160 }}>
            <svg width="100%" height="100%" viewBox="0 0 480 160" preserveAspectRatio="none">
              {/* 网格线 */}
              {[0, 40, 80, 120, 160].map((y) => (
                <line key={y} x1="0" y1={y} x2="480" y2={y} stroke="white" strokeOpacity="0.04" />
              ))}

              {/* 平台平均线 */}
              <line
                x1="0"
                y1={160 - ((platformAvg.accuracy - minAccuracy) / accuracyRange) * 140 - 10}
                x2="480"
                y2={160 - ((platformAvg.accuracy - minAccuracy) / accuracyRange) * 140 - 10}
                stroke="white"
                strokeOpacity="0.15"
                strokeDasharray="4 4"
              />

              {/* 用户准确率折线 */}
              <polyline
                points={accuracyTrend
                  .map((d, i) => {
                    const x = (i / (accuracyTrend.length - 1)) * 460 + 10;
                    const y = 150 - ((d.value - minAccuracy) / accuracyRange) * 140;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="hsl(192, 91%, 56%)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 面积填充 */}
              <polygon
                points={[
                  ...accuracyTrend.map((d, i) => {
                    const x = (i / (accuracyTrend.length - 1)) * 460 + 10;
                    const y = 150 - ((d.value - minAccuracy) / accuracyRange) * 140;
                    return `${x},${y}`;
                  }),
                  `470,155`,
                  `10,155`,
                ].join(" ")}
                fill="url(#accuracyGrad)"
              />

              {/* 终点圆 */}
              <circle
                cx={470}
                cy={150 - ((accuracyTrend[accuracyTrend.length - 1].value - minAccuracy) / accuracyRange) * 140}
                r="4"
                fill="hsl(192, 91%, 56%)"
              />

              <defs>
                <linearGradient id="accuracyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(192, 91%, 56%)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="hsl(192, 91%, 56%)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* 标签 */}
            <div className="absolute right-0 top-0 rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
              {accuracyTrend[accuracyTrend.length - 1].value}%
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
            <span>W1</span>
            <span className="flex items-center gap-1">
              <span className="h-px w-4 border-t border-dashed border-white/30" />
              平台平均 {platformAvg.accuracy}%
            </span>
            <span>W12</span>
          </div>
        </GlassCard>

        {/* 和平台用户对比 */}
        <GlassCard className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-secondary" />
            <h3 className="font-semibold">你 vs 平台平均</h3>
          </div>

          <div className="space-y-4">
            {comparisons.map((c) => {
              const userPercent = Math.min(100, (c.user / Math.max(c.user, c.avg, 1)) * 100);
              const avgPercent = Math.min(100, (c.avg / Math.max(c.user, c.avg, 1)) * 100);
              const isAhead = c.user > c.avg;
              return (
                <div key={c.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{c.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={cn("font-bold", isAhead ? "text-success" : "text-destructive")}>
                        {c.user}{c.suffix}
                      </span>
                      <span className="text-muted-foreground/40">vs</span>
                      <span className="text-muted-foreground">{c.avg}{c.suffix}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={cn("h-full rounded-full", isAhead ? "bg-success" : "bg-destructive")}
                        style={{ width: `${userPercent}%` }}
                      />
                    </div>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-white/20"
                        style={{ width: `${avgPercent}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-0.5 flex justify-between text-[9px] text-muted-foreground/40">
                    <span>你</span>
                    <span>平台平均</span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* 模拟收益对比 */}
        <GlassCard className="p-5 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LineChart className="h-4 w-4 text-ai" />
              <h3 className="font-semibold">模拟收益对比</h3>
            </div>
            <div className="flex items-center gap-4 text-[10px]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-4 rounded-full bg-primary/60" />
                你的判断
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-4 rounded-full bg-ai/60" />
                AI 建议
              </span>
            </div>
          </div>
          <p className="mb-4 text-[10px] text-muted-foreground">
            基于你的答题记录模拟：如果按你的判断操作 vs 按 AI 综合分析操作，累计收益差异
          </p>

          {/* 收益总览 */}
          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <div className="text-[10px] text-muted-foreground">你的累计收益</div>
              <div className={cn("mt-1 text-lg font-bold", userTotalProfit >= 0 ? "text-success" : "text-destructive")}>
                {userTotalProfit >= 0 ? "+" : ""}{userTotalProfit}
              </div>
            </div>
            <div className="rounded-xl bg-ai/5 p-3 text-center">
              <div className="text-[10px] text-muted-foreground">AI 建议收益</div>
              <div className={cn("mt-1 text-lg font-bold", aiTotalProfit >= 0 ? "text-ai" : "text-destructive")}>
                {aiTotalProfit >= 0 ? "+" : ""}{aiTotalProfit}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <div className="text-[10px] text-muted-foreground">潜在差距</div>
              <div className="mt-1 text-lg font-bold text-yellow-400">
                +{profitDiff}
              </div>
            </div>
          </div>

          {/* 累计收益折线图 */}
          <div className="relative" style={{ height: 180 }}>
            <svg width="100%" height="100%" viewBox="0 0 480 180" preserveAspectRatio="none">
              {/* 零线 */}
              <line
                x1="0"
                y1={170 - ((0 - minCum) / cumRange) * 160}
                x2="480"
                y2={170 - ((0 - minCum) / cumRange) * 160}
                stroke="white"
                strokeOpacity="0.08"
              />

              {/* 用户累计收益线 */}
              <polyline
                points={cumulativeData
                  .map((d, i) => {
                    const x = (i / (cumulativeData.length - 1)) * 460 + 10;
                    const y = 170 - ((d.user - minCum) / cumRange) * 160;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="hsl(192, 91%, 56%)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.6"
              />

              {/* AI 累计收益线 */}
              <polyline
                points={cumulativeData
                  .map((d, i) => {
                    const x = (i / (cumulativeData.length - 1)) * 460 + 10;
                    const y = 170 - ((d.ai - minCum) / cumRange) * 160;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="hsl(180, 100%, 70%)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* AI 面积 */}
              <polygon
                points={[
                  ...cumulativeData.map((d, i) => {
                    const x = (i / (cumulativeData.length - 1)) * 460 + 10;
                    const y = 170 - ((d.ai - minCum) / cumRange) * 160;
                    return `${x},${y}`;
                  }),
                  `470,${170 - ((0 - minCum) / cumRange) * 160}`,
                  `10,${170 - ((0 - minCum) / cumRange) * 160}`,
                ].join(" ")}
                fill="hsl(180, 100%, 70%)"
                fillOpacity="0.05"
              />

              {/* 终点 */}
              <circle
                cx={470}
                cy={170 - ((cumulativeData[cumulativeData.length - 1].ai - minCum) / cumRange) * 160}
                r="4"
                fill="hsl(180, 100%, 70%)"
              />
              <circle
                cx={470}
                cy={170 - ((cumulativeData[cumulativeData.length - 1].user - minCum) / cumRange) * 160}
                r="3"
                fill="hsl(192, 91%, 56%)"
                fillOpacity="0.6"
              />
            </svg>
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>W1</span>
            <span>W12</span>
          </div>

          <div className="mt-4 rounded-xl bg-ai/5 p-3">
            <div className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ai" />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                如果你在每次答题后参考 AI 的分析再做最终决定，模拟收益可以提高约
                <span className="font-bold text-ai"> {Math.round((profitDiff / Math.max(Math.abs(userTotalProfit), 1)) * 100)}%</span>。
                关键差异在于：AI 能帮你在市场恐慌时避免冲动操作，并在趋势确认时更果断入场。
              </p>
            </div>
          </div>
        </GlassCard>

        {/* 认知维度变化 */}
        <GlassCard className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Brain className="h-4 w-4 text-ai" />
            <h3 className="font-semibold">认知维度变化</h3>
            <span className="text-[10px] text-muted-foreground">（加入 OnCoin 以来）</span>
          </div>

          <div className="space-y-3.5">
            {dimensionHistory.map((d) => {
              const change = d.current - d.start;
              const isPositive = d.key === "emotion" ? change < 0 : change > 0; // 情绪分越低越好
              const displayChange = d.key === "emotion" ? -change : change;
              return (
                <div key={d.key}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{d.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground/40">{d.start}</span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground/40" />
                      <span className={cn("font-bold", d.color)}>{d.current}</span>
                      <span className={cn(
                        "rounded-full px-1.5 py-0.5 text-[9px] font-medium",
                        isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                      )}>
                        {isPositive ? "↑" : "↓"} {Math.abs(displayChange)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {/* 起始值 */}
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]" style={{ width: `${d.start}%` }}>
                      <div className={cn("h-full rounded-full opacity-30", d.bg)} style={{ width: "100%" }} />
                    </div>
                    {/* 增长部分 */}
                    {change > 0 && (
                      <div className="h-1.5 overflow-hidden rounded-full" style={{ width: `${change}%` }}>
                        <div className={cn("h-full rounded-full", d.bg)} style={{ width: "100%" }} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* 成长里程碑 */}
        <GlassCard className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <h3 className="font-semibold">成长里程碑</h3>
          </div>

          <div className="relative">
            {/* 连接线 */}
            <div className="absolute left-[15px] top-4 bottom-4 w-px bg-white/[0.06]" />

            <div className="space-y-4">
              {milestones.map((m, i) => {
                const Icon = m.icon;
                return (
                  <div key={m.label} className="relative flex items-center gap-3">
                    <div className={cn(
                      "relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
                      m.done ? "bg-success/10" : "bg-white/[0.04]"
                    )}>
                      <Icon className={cn("h-4 w-4", m.done ? "text-success" : "text-muted-foreground/40")} />
                    </div>
                    <div className="flex-1">
                      <span className={cn(
                        "text-sm",
                        m.done ? "font-medium" : "text-muted-foreground/50"
                      )}>
                        {m.label}
                      </span>
                    </div>
                    <span className={cn(
                      "text-[10px]",
                      m.done ? "text-muted-foreground" : "text-ai"
                    )}>
                      {m.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </div>

      {/* AI 总结 */}
      <GlassCard className="mt-6 p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ai" />
          <h3 className="font-semibold">AI 成长总结</h3>
        </div>
        <div className="rounded-xl bg-ai/5 p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            你加入 OnCoin <span className="font-medium text-foreground">12 周</span>以来，整体判断能力有了显著提升。
            <span className="font-medium text-success">答题准确率从 42% 提升到 72%</span>，特别是在技术分析方面进步最大。
            你的逻辑思维在平台用户中已经处于<span className="font-medium text-primary"> Top 22%</span>。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            接下来的建议：重点关注<span className="font-medium text-ai">宏观分析</span>维度——
            这是你目前提升空间最大的方向。建议多观看宏观巨鲸的直播，并在答题时多思考宏观因素对币价的影响。
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
