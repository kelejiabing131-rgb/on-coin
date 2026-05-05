"use client";

import { mockCognitiveProfile } from "@/data/mock-cognitive-profile";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowUp,
  ArrowDown,
  Layers,
} from "lucide-react";

export default function TechnicalScorePage() {
  const profile = mockCognitiveProfile;
  const currentScore = profile.dimensions.technical;
  const prevScore = profile.previousWeek?.technical || 0;
  const scoreDiff = currentScore - prevScore;
  const isUp = scoreDiff > 0;

  // 模拟技术分析评分明细
  const scoreBreakdown = [
    {
      category: "K 线形态识别",
      score: 82,
      weight: 25,
      description: "你识别双顶、头肩顶、三角形等经典 K 线形态的能力",
      trend: "up" as const,
    },
    {
      category: "指标运用准确性",
      score: 70,
      weight: 25,
      description: "RSI、MACD、布林带等技术指标的使用频率与准确度",
      trend: "up" as const,
    },
    {
      category: "支撑阻力位判断",
      score: 75,
      weight: 20,
      description: "你对关键支撑和阻力位的预判是否贴近实际价格表现",
      trend: "stable" as const,
    },
    {
      category: "趋势方向判断",
      score: 68,
      weight: 15,
      description: "你对短中长期趋势的判断是否与市场实际走势一致",
      trend: "down" as const,
    },
    {
      category: "时间周期理解",
      score: 60,
      weight: 15,
      description: "你是否能正确区分不同时间周期的信号，避免周期混淆",
      trend: "up" as const,
    },
  ];

  // 模拟每周趋势
  const weeklyTrend = [
    { week: "第1周", score: 50 },
    { week: "第2周", score: 55 },
    { week: "第3周", score: 62 },
    { week: "第4周", score: 60 },
    { week: "上周", score: prevScore },
    { week: "本周", score: currentScore },
  ];
  const maxScore = Math.max(...weeklyTrend.map((w) => w.score));

  // 模拟最近使用的技术工具
  const toolUsage = [
    { tool: "RSI", count: 18, accuracy: 72 },
    { tool: "MACD", count: 15, accuracy: 68 },
    { tool: "布林带", count: 12, accuracy: 75 },
    { tool: "支撑阻力", count: 22, accuracy: 78 },
    { tool: "成交量", count: 10, accuracy: 65 },
    { tool: "K 线形态", count: 14, accuracy: 82 },
  ];
  const maxCount = Math.max(...toolUsage.map((t) => t.count));

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold">技术分析得分详情</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          衡量你运用技术分析工具做出交易判断的能力，基于多维度综合评估
        </p>
      </div>

      {/* 总分卡片 */}
      <GlassCard className="mb-8 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              当前技术分析得分
            </div>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-5xl font-bold text-primary">{currentScore}</span>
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
            className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary transition-all"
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

        {/* 右侧：趋势 + 工具使用 + 分析 */}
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
                        isCurrent ? "bg-primary" : "bg-primary/30"
                      )}
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[9px] text-muted-foreground">{w.week}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* 技术工具使用统计 */}
          <GlassCard className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <h3 className="font-semibold">技术工具使用统计</h3>
            </div>
            <div className="space-y-3">
              {toolUsage.map((item) => (
                <div key={item.tool} className="flex items-center gap-3">
                  <span className="w-16 text-xs text-muted-foreground">{item.tool}</span>
                  <div className="flex-1">
                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-primary/60"
                        style={{ width: `${(item.count / maxCount) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-8 text-right text-[10px] text-muted-foreground">{item.count}次</span>
                  <span className={cn(
                    "w-10 text-right text-[10px] font-medium",
                    item.accuracy >= 75 ? "text-success" : item.accuracy >= 60 ? "text-primary" : "text-destructive"
                  )}>
                    {item.accuracy}%
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] text-muted-foreground">
              * 使用次数 = 你在答题和判断中引用该工具的次数，准确率 = 引用后判断正确的比例
            </p>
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
                  本周你在 K 线形态识别上表现突出，成功识别了 BTC 的双顶形态和 ETH 的上升三角形。
                  同时，你开始更频繁地结合 RSI 和 MACD 做交叉验证，提高了指标运用的准确性。
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-lg bg-destructive/5 p-3">
                <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" />
                <div className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-destructive">仍需改进：</span>
                  你在短线趋势判断中有几次将 15 分钟线的信号当作日线信号来操作，
                  导致时间周期混淆。建议在分析时先明确当前使用的时间框架。
                </div>
              </div>
            </div>
          </GlassCard>

          {/* 如何提高 */}
          <GlassCard className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-yellow-400" />
              <h3 className="font-semibold">如何提高技术分析得分</h3>
            </div>
            <div className="space-y-2.5">
              {[
                "每次分析前先确定使用的时间周期，避免混淆不同级别的信号",
                "学习将 2-3 个指标组合使用，如 RSI + MACD + 成交量交叉验证",
                "在直播答题时写下你看到的具体形态名称，强化形态识别记忆",
                "记录你的支撑阻力位预判，对比实际价格表现来校准判断",
                "关注 KOL 直播中的实战技术分析讲解，学习新的分析方法",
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
