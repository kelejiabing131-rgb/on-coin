"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";
import { mockPredictions, mockLeaderboards, mockKOLLeaderboards, categoryLabels } from "@/data/mock-activities";
import type { LeaderboardPeriod } from "@/data/mock-activities";
import {
  ArrowLeft,
  Users,
  Diamond,
  Clock,
  Sparkles,
  Crown,
  CheckCircle2,
  Flame,
  Bookmark,
  Share2,
  BadgeCheck,
} from "lucide-react";

const leaderboardTabs = [
  { key: "daily" as LeaderboardPeriod, label: "今日" },
  { key: "weekly" as LeaderboardPeriod, label: "本周" },
  { key: "monthly" as LeaderboardPeriod, label: "本月" },
];

export default function PredictionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const event = useMemo(
    () => mockPredictions.find((p) => p.id === id),
    [id]
  );

  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [lbPeriod, setLbPeriod] = useState<LeaderboardPeriod>("weekly");
  const [lbType, setLbType] = useState<"user" | "kol">("user");

  if (!event) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-sm text-muted-foreground">
        竞猜不存在
      </div>
    );
  }

  const isActive = event.status === "active";
  const isSettled = event.status === "settled";
  const isUpcoming = event.status === "upcoming";

  const deadlineDate = new Date(event.deadline);
  const settleDate = new Date(event.settleTime);

  // 按选项分组 KOL
  const kolsByOption: Record<string, typeof event.kols> = {};
  event.kols?.forEach((kol) => {
    if (!kolsByOption[kol.choiceOptionId]) kolsByOption[kol.choiceOptionId] = [];
    kolsByOption[kol.choiceOptionId]!.push(kol);
  });

  return (
    <div className="p-4 md:p-6">
      {/* 返回 */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        返回
      </button>

      <div className="mx-auto max-w-2xl">
        {/* 头部 */}
        <div className="mb-6">
          {/* 分类 + 状态 */}
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
              {categoryLabels[event.category]}
            </span>
            {isActive && (
              <span className="rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-medium text-success">
                进行中
              </span>
            )}
            {isSettled && (
              <span className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                已结算
              </span>
            )}
            {isUpcoming && (
              <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-medium text-primary">
                即将开始
              </span>
            )}
            {event.featured && (
              <span className="rounded-full bg-yellow-500/15 px-2.5 py-1 text-[10px] font-medium text-yellow-400">
                🔥 热门
              </span>
            )}
          </div>

          {/* Icon + 标题 */}
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white/[0.05] text-2xl">
              {event.icon}
            </span>
            <h1 className="text-xl font-bold leading-snug tracking-tight">
              {event.question}
            </h1>
          </div>

          {/* 操作按钮 */}
          <div className="mt-4 flex items-center gap-3">
            <button className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-white/[0.08]">
              <Bookmark className="h-3.5 w-3.5" />
              收藏
            </button>
            <button className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-white/[0.08]">
              <Share2 className="h-3.5 w-3.5" />
              分享
            </button>
          </div>
        </div>

        {/* 数据栏 */}
        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Diamond className="h-3.5 w-3.5 text-cyan-400" />
            <span className="font-medium text-foreground">${formatNumber(event.volume / 100)}</span>
            <span>交易量</span>
          </span>
          <span className="h-3 w-px bg-white/[0.08]" />
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">{formatNumber(event.totalParticipants)}</span>
            <span>参与者</span>
          </span>
          <span className="h-3 w-px bg-white/[0.08]" />
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {isSettled
                ? `已于 ${settleDate.toLocaleDateString("zh-CN")} 结算`
                : `截止 ${deadlineDate.toLocaleDateString("zh-CN", { month: "short", day: "numeric" })}`}
            </span>
          </span>
        </div>

        {/* 投票 / 结果区 */}
        <div className="mb-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          {isSettled && event.resultOptionId && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-success/10 px-4 py-2.5 text-sm font-medium text-success">
              <CheckCircle2 className="h-4 w-4" />
              结果：{event.options.find((o) => o.id === event.resultOptionId)?.label}
            </div>
          )}

          <div className="space-y-3">
            {event.options.map((option) => {
              const isWinner = isSettled && option.id === event.resultOptionId;
              const isSelected = userChoice === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => {
                    if (isActive && !userChoice) setUserChoice(option.id);
                  }}
                  disabled={!isActive || !!userChoice}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left transition-all",
                    isWinner
                      ? "border-success/30 bg-success/[0.08]"
                      : isSelected
                        ? "border-primary/40 bg-primary/10"
                        : isActive && !userChoice
                          ? "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] hover:bg-white/[0.06]"
                          : "border-white/[0.06] bg-white/[0.02]"
                  )}
                >
                  {/* 百分比背景条 */}
                  <div
                    className={cn(
                      "absolute inset-y-0 left-0 transition-all",
                      isWinner
                        ? "bg-success/10"
                        : isSelected
                          ? "bg-primary/10"
                          : "bg-white/[0.03]"
                    )}
                    style={{ width: `${option.percentage}%` }}
                  />

                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {isWinner && <CheckCircle2 className="h-4 w-4 text-success" />}
                      {isSelected && !isSettled && <CheckCircle2 className="h-4 w-4 text-primary" />}
                      <span className={cn(
                        "text-sm font-medium",
                        isWinner ? "text-success" : isSelected ? "text-primary" : ""
                      )}>
                        {option.label}
                      </span>

                      {/* 该选项的 KOL */}
                      {kolsByOption[option.id] && kolsByOption[option.id]!.length > 0 && (
                        <div className="flex items-center gap-1 ml-2">
                          {kolsByOption[option.id]!.slice(0, 3).map((kol) => (
                            <span
                              key={kol.kolId}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.1] text-[9px] font-bold"
                              title={kol.name}
                            >
                              {kol.avatar}
                            </span>
                          ))}
                          {kolsByOption[option.id]!.length > 3 && (
                            <span className="text-[10px] text-muted-foreground">
                              +{kolsByOption[option.id]!.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <span className={cn(
                      "text-sm font-bold",
                      isWinner
                        ? "text-success"
                        : option.percentage >= 50
                          ? "text-success"
                          : "text-destructive"
                    )}>
                      {option.percentage}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 投票成功反馈 */}
          {userChoice && isActive && (
            <div className="mt-4 flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
              <CheckCircle2 className="h-3.5 w-3.5" />
              竞猜成功！已选择「{event.options.find((o) => o.id === userChoice)?.label}」
            </div>
          )}

          {isUpcoming && (
            <div className="mt-3 text-center text-xs text-muted-foreground/60">
              竞猜尚未开放，敬请期待
            </div>
          )}
        </div>

        {/* 描述 */}
        {event.description && (
          <div className="mb-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <h3 className="mb-2 text-sm font-semibold">详细说明</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {event.description}
            </p>
          </div>
        )}

        {/* AI 分析 */}
        <div className="mb-6 rounded-2xl border border-ai/10 bg-ai/[0.03] p-5">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ai">
            <Sparkles className="h-4 w-4" />
            AI 分析
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {event.aiReason}
          </p>
        </div>

        {/* KOL 观点 */}
        {event.kols && event.kols.length > 0 && (
          <div className="mb-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center gap-1.5 text-sm font-semibold">
              <Crown className="h-4 w-4 text-yellow-400" />
              KOL 观点
            </div>
            <div className="space-y-3">
              {event.options.map((option) => {
                const optionKols = kolsByOption[option.id];
                if (!optionKols || optionKols.length === 0) return null;
                return (
                  <div key={option.id}>
                    <div className="mb-2 text-xs font-medium text-muted-foreground">
                      选择「{option.label}」
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {optionKols.map((kol) => (
                        <Link
                          key={kol.kolId}
                          href={`/kol/${kol.kolId}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 text-xs font-medium transition-colors hover:bg-white/[0.08]"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-[10px] font-bold">
                            {kol.avatar}
                          </span>
                          {kol.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 时间信息 */}
        <div className="mb-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          <h3 className="mb-3 text-sm font-semibold">时间</h3>
          <div className="space-y-2 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>投票截止</span>
              <span className="font-medium text-foreground">
                {deadlineDate.toLocaleString("zh-CN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span>结算时间</span>
              <span className="font-medium text-foreground">
                {settleDate.toLocaleString("zh-CN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        </div>

        {/* 排行榜 */}
        <div className="mb-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Crown className="h-4 w-4 text-yellow-400" />
              竞猜排行榜
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 rounded-lg bg-white/[0.04] p-0.5">
                <button
                  onClick={() => setLbType("user")}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-all",
                    lbType === "user"
                      ? "bg-white/[0.1] text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  用户榜
                </button>
                <button
                  onClick={() => setLbType("kol")}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-all",
                    lbType === "kol"
                      ? "bg-white/[0.1] text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  KOL 榜
                </button>
              </div>
              <div className="flex gap-1 rounded-lg bg-white/[0.04] p-0.5">
                {leaderboardTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setLbPeriod(tab.key)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-all",
                      lbPeriod === tab.key
                        ? "bg-white/[0.1] text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 用户榜 */}
          {lbType === "user" && (
            <div className="space-y-1.5">
              {mockLeaderboards[lbPeriod].map((user) => (
                <div
                  key={user.userId}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.03]"
                >
                  <span
                    className={cn(
                      "w-6 text-center text-sm font-bold",
                      user.rank === 1
                        ? "text-yellow-400"
                        : user.rank === 2
                          ? "text-gray-300"
                          : user.rank === 3
                            ? "text-amber-600"
                            : "text-muted-foreground/50"
                    )}
                  >
                    {user.rank <= 3
                      ? ["🥇", "🥈", "🥉"][user.rank - 1]
                      : `#${user.rank}`}
                  </span>
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-[10px] font-bold">
                    {user.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-medium">{user.username}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px]">
                    <span
                      className={cn(
                        "font-medium",
                        user.winRate >= 70
                          ? "text-success"
                          : user.winRate >= 60
                            ? "text-yellow-400"
                            : "text-muted-foreground"
                      )}
                    >
                      {user.winRate}%
                    </span>
                    <span className="flex items-center gap-0.5 text-cyan-400">
                      <Diamond className="h-3 w-3" />
                      {formatNumber(user.earned)}
                    </span>
                    {user.streak > 0 && (
                      <span className="flex items-center gap-0.5 text-orange-400">
                        <Flame className="h-3 w-3" />
                        {user.streak}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* KOL 榜 */}
          {lbType === "kol" && (
            <div className="space-y-1.5">
              {mockKOLLeaderboards[lbPeriod].map((kol) => (
                <Link
                  key={kol.kolId}
                  href={`/kol/${kol.kolId}`}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.03]"
                >
                  <span
                    className={cn(
                      "w-6 text-center text-sm font-bold",
                      kol.rank === 1
                        ? "text-yellow-400"
                        : kol.rank === 2
                          ? "text-gray-300"
                          : kol.rank === 3
                            ? "text-amber-600"
                            : "text-muted-foreground/50"
                    )}
                  >
                    {kol.rank <= 3
                      ? ["🥇", "🥈", "🥉"][kol.rank - 1]
                      : `#${kol.rank}`}
                  </span>
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400/30 to-orange-400/10 text-[10px] font-bold">
                    {kol.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-medium">{kol.name}</span>
                      {kol.isVerified && (
                        <BadgeCheck className="h-3 w-3 text-primary" />
                      )}
                    </div>
                    <div className="mt-0.5 flex gap-1">
                      {kol.focusCoins.map((coin) => (
                        <span
                          key={coin}
                          className="rounded bg-white/[0.06] px-1 py-0.5 text-[8px] text-muted-foreground"
                        >
                          {coin}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px]">
                    <span
                      className={cn(
                        "font-medium",
                        kol.winRate >= 70
                          ? "text-success"
                          : kol.winRate >= 60
                            ? "text-yellow-400"
                            : "text-muted-foreground"
                      )}
                    >
                      {kol.winRate}%
                    </span>
                    <span className="text-muted-foreground">
                      {kol.correctCount}/{kol.totalCount}
                    </span>
                    {kol.streak > 0 && (
                      <span className="flex items-center gap-0.5 text-orange-400">
                        <Flame className="h-3 w-3" />
                        {kol.streak}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}
