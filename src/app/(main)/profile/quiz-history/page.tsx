"use client";

import { mockQuizCards } from "@/data/mock-quiz";
import { mockKOLs } from "@/data/mock-kols";
import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import { mockCognitiveProfile } from "@/data/mock-cognitive-profile";
import {
  Target,
  Check,
  X,
  HelpCircle,
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  BarChart3,
  Clock,
} from "lucide-react";

function formatCountdown(verifyBy: string) {
  const diff = new Date(verifyBy).getTime() - Date.now();
  if (diff <= 0) return "即将出结果";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    const remainHours = hours % 24;
    return remainHours > 0 ? `约 ${days} 天 ${remainHours} 小时` : `约 ${days} 天`;
  }
  if (hours >= 1) {
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `约 ${hours} 小时 ${mins} 分钟`;
  }
  const mins = Math.floor(diff / (1000 * 60));
  return `约 ${mins} 分钟`;
}

export default function QuizHistoryPage() {
  const profile = mockCognitiveProfile;
  const allQuizzes = mockQuizCards;
  const validated = allQuizzes.filter((q) => q.result === "validated");
  const debunked = allQuizzes.filter((q) => q.result === "debunked");
  const pending = allQuizzes.filter((q) => q.result === "pending");

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold">答题准确率</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          AI 根据你在直播中对 KOL 观点的判断来评估你的市场洞察力
        </p>
      </div>

      {/* 总览 */}
      <div className="mb-8 grid grid-cols-3 gap-3">
        <GlassCard className="p-4 text-center">
          <div className="text-3xl font-bold text-primary">{profile.quizAccuracy}%</div>
          <div className="mt-1 text-xs text-muted-foreground">总准确率</div>
          <div className="mx-auto mt-2 h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-primary" style={{ width: `${profile.quizAccuracy}%` }} />
          </div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-3xl font-bold text-success">{validated.length}</div>
          <div className="mt-1 text-xs text-muted-foreground">判断正确</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <div className="text-3xl font-bold text-destructive">{debunked.length}</div>
          <div className="mt-1 text-xs text-muted-foreground">判断错误</div>
        </GlassCard>
      </div>

      {/* AI 总结 */}
      <GlassCard className="mb-8 p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ai" />
          <h2 className="text-sm font-semibold">AI 分析你的判断模式</h2>
        </div>
        <div className="space-y-3 text-xs leading-relaxed text-muted-foreground">
          <p>
            你在<span className="font-medium text-success">技术分析类</span>观点上的判断准确率最高（78%），
            说明你对图表形态和技术指标有较好的理解。
          </p>
          <p>
            但在<span className="font-medium text-destructive">宏观趋势类</span>判断上准确率偏低（45%），
            你容易受到短期情绪影响而忽视宏观面的变化。建议多关注美联储政策、经济数据等宏观信息。
          </p>
          <p>
            <span className="font-medium text-yellow-400">改进建议：</span>做判断前先问自己
            「我是基于数据还是基于感觉？」，并尝试写下支持和反对的理由各三条。
          </p>
        </div>
      </GlassCard>

      {/* 答题记录 */}
      <h2 className="mb-4 text-lg font-semibold">全部答题记录</h2>
      <div className="space-y-4">
        {allQuizzes.map((quiz) => {
          const isValidated = quiz.result === "validated";
          const isDebunked = quiz.result === "debunked";
          const isPending = quiz.result === "pending";
          const userCorrect =
            (quiz.userAnswer === "同意" && isValidated) ||
            (quiz.userAnswer === "不同意" && isDebunked);

          return (
            <GlassCard key={quiz.id} className="overflow-hidden">
              {/* 状态条 */}
              <div
                className={cn(
                  "flex items-center justify-between px-5 py-2.5 text-xs font-medium",
                  isValidated ? "bg-success/5 text-success" :
                  isDebunked ? "bg-destructive/5 text-destructive" :
                  "bg-muted/5 text-muted-foreground"
                )}
              >
                <div className="flex items-center gap-1.5">
                  {isValidated && <Check className="h-3.5 w-3.5" />}
                  {isDebunked && <X className="h-3.5 w-3.5" />}
                  {isPending && <Clock className="h-3.5 w-3.5" />}
                  {isValidated ? "观点已验证" : isDebunked ? "观点已推翻" : "等待验证中"}
                </div>
                {isPending && quiz.verifyBy && (
                  <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px]">
                    {formatCountdown(quiz.verifyBy)}后出结果
                  </span>
                )}
                {quiz.userAnswer && !isPending && (
                  <span className={cn(
                    "rounded-full px-2 py-0.5",
                    userCorrect ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                  )}>
                    你{userCorrect ? "判断正确" : "判断错误"}
                  </span>
                )}
              </div>

              <div className="p-5">
                {/* KOL 观点 */}
                <div className="mb-3">
                  <p className="text-sm font-medium">{quiz.kolOpinion}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{quiz.context}</p>
                </div>

                {/* 用户选择 */}
                {quiz.userAnswer && (
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">你的选择：</span>
                    <span className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      quiz.userAnswer === "同意" ? "bg-success/10 text-success" :
                      quiz.userAnswer === "不同意" ? "bg-destructive/10 text-destructive" :
                      "bg-muted/10 text-muted-foreground"
                    )}>
                      {quiz.userAnswer}
                    </span>
                  </div>
                )}

                {/* AI 深度分析 */}
                {quiz.aiAnalysis && (
                  <div className="rounded-xl border border-ai/10 bg-ai/5 p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ai">
                      <Sparkles className="h-3 w-3" />
                      AI 市场分析
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {quiz.aiAnalysis}
                    </p>

                    {/* 市场因素分析 */}
                    {isDebunked && (
                      <div className="mt-3 space-y-2">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-ai/70">
                          导致观点失败的关键因素
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {["市场情绪突变", "意外宏观数据", "大户抛售"].map((factor) => (
                            <span key={factor} className="flex items-center gap-1 rounded-full bg-destructive/5 px-2 py-0.5 text-[10px] text-destructive/80">
                              <AlertTriangle className="h-2.5 w-2.5" />
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {isValidated && (
                      <div className="mt-3 space-y-2">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-ai/70">
                          验证观点的支撑因素
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {["技术形态确认", "资金流入增加", "市场共识增强"].map((factor) => (
                            <span key={factor} className="flex items-center gap-1 rounded-full bg-success/5 px-2 py-0.5 text-[10px] text-success/80">
                              <TrendingUp className="h-2.5 w-2.5" />
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 等待验证 */}
                {isPending && (
                  <div className="rounded-xl bg-muted/5 p-4">
                    <div className="flex items-center justify-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground/40" />
                      <p className="text-xs text-muted-foreground">
                        {quiz.verifyBy
                          ? <>预计 <span className="font-medium text-foreground">{formatCountdown(quiz.verifyBy)}</span> 后出结果</>
                          : "市场结果尚未确认，验证后会通知你"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
