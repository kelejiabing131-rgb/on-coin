"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";
import {
  mockPredictions,
  mockLeaderboards,
  mockKOLLeaderboards,
  mockUserStats,
  categoryLabels,
} from "@/data/mock-activities";
import type { LeaderboardPeriod } from "@/data/mock-activities";
import type { PredictionCategory } from "@/types/activity";
import {
  Trophy,
  Users,
  Diamond,
  Flame,
  Crown,
  Target,
  TrendingUp,
  Bookmark,
  Sparkles,
  CheckCircle2,
  BadgeCheck,
} from "lucide-react";

// 分类 Tab
const categoryTabs = [
  { key: "all", label: "全部" },
  { key: "crypto", label: "币圈" },
  { key: "finance", label: "金融" },
  { key: "meme", label: "Meme" },
  { key: "trending", label: "热门话题" },
] as const;

type CategoryTab = (typeof categoryTabs)[number]["key"];

// ──────────────────────────────────
//  Polymarket 风格竞猜卡片
// ──────────────────────────────────
function PredictionCard({ event }: { event: (typeof mockPredictions)[number] }) {
  const isSettled = event.status === "settled";
  const isUpcoming = event.status === "upcoming";
  const winningOption = isSettled
    ? event.options.find((o) => o.id === event.resultOptionId)
    : null;

  return (
    <Link href={`/activities/${event.id}`}>
      <div className="group relative flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.1] hover:bg-white/[0.04] hover:shadow-xl hover:shadow-black/20">
        {/* 状态标签 */}
        {isSettled && (
          <div className="absolute right-3 top-3 rounded-md bg-white/[0.08] px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            已结算
          </div>
        )}
        {isUpcoming && (
          <div className="absolute right-3 top-3 rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
            即将开始
          </div>
        )}
        {event.featured && !isSettled && !isUpcoming && (
          <div className="absolute right-3 top-3 rounded-md bg-yellow-500/15 px-2 py-0.5 text-[10px] font-medium text-yellow-400">
            🔥 热门
          </div>
        )}

        {/* Icon + 问题 */}
        <div className="mb-4 flex items-start gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-lg">
            {event.icon}
          </span>
          <h3 className="text-sm font-semibold leading-snug pr-12">
            {event.question}
          </h3>
        </div>

        {/* 选项按钮 */}
        <div className="mb-4 mt-auto flex flex-wrap gap-2">
          {event.options.map((option) => {
            const isWinner = isSettled && option.id === event.resultOptionId;
            return (
              <div
                key={option.id}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  isWinner
                    ? "bg-success/20 text-success"
                    : isSettled
                      ? "bg-white/[0.04] text-muted-foreground"
                      : "bg-white/[0.06] text-foreground hover:bg-white/[0.1]"
                )}
              >
                {isWinner && <CheckCircle2 className="h-3 w-3" />}
                <span>{option.label}</span>
                <span
                  className={cn(
                    "font-bold",
                    !isSettled && option.percentage >= 50
                      ? "text-success"
                      : !isSettled && option.percentage < 50
                        ? "text-destructive"
                        : ""
                  )}
                >
                  {option.percentage}%
                </span>
              </div>
            );
          })}
        </div>

        {/* 底部信息 */}
        <div className="flex items-center justify-between border-t border-white/[0.04] pt-3 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Diamond className="h-3 w-3 text-cyan-400" />
              ${formatNumber(event.volume / 100)}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {formatNumber(event.totalParticipants)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground/60">
              {categoryLabels[event.category]}
            </span>
            <Bookmark className="h-3.5 w-3.5 text-muted-foreground/40 transition-colors group-hover:text-muted-foreground" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ──────────────────────────────────
//  主页面
// ──────────────────────────────────
const leaderboardTabs = [
  { key: "daily" as LeaderboardPeriod, label: "今日" },
  { key: "weekly" as LeaderboardPeriod, label: "本周" },
  { key: "monthly" as LeaderboardPeriod, label: "本月" },
];

export default function ActivitiesPage() {
  const [categoryTab, setCategoryTab] = useState<CategoryTab>("all");
  const [lbPeriod, setLbPeriod] = useState<LeaderboardPeriod>("weekly");
  const [lbType, setLbType] = useState<"user" | "kol">("user");

  const filtered = useMemo(() => {
    let list = mockPredictions;
    if (categoryTab !== "all") {
      list = list.filter((p) => p.category === categoryTab);
    }
    // 排序：featured 在前，active > upcoming > settled
    const statusOrder = { active: 0, upcoming: 1, settled: 2 };
    return [...list].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return statusOrder[a.status] - statusOrder[b.status];
    });
  }, [categoryTab]);

  const activeCount = mockPredictions.filter((p) => p.status === "active").length;

  return (
    <div className="p-4 md:p-6">
      {/* 页面标题 */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Trophy className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">预测市场</h1>
            <p className="text-xs text-muted-foreground">
              {activeCount} 个进行中 · 参与竞猜赢取钻石
            </p>
          </div>
        </div>
      </div>

      {/* 用户数据卡 */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Diamond className="h-3 w-3 text-cyan-400" />
            我的钻石
          </div>
          <span className="text-lg font-bold">
            {formatNumber(mockUserStats.diamonds)}
          </span>
        </div>
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Flame className="h-3 w-3 text-orange-400" />
            连胜
          </div>
          <span className="text-lg font-bold">{mockUserStats.streak} 场</span>
        </div>
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Target className="h-3 w-3" />
            本周参与
          </div>
          <span className="text-lg font-bold">
            {mockUserStats.weeklyParticipation} 次
          </span>
        </div>
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3 text-success" />
            胜率
          </div>
          <span className="text-lg font-bold">
            {mockUserStats.weeklyWinRate}%
          </span>
        </div>
      </div>

      {/* 分类 Tab */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categoryTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setCategoryTab(tab.key)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              categoryTab === tab.key
                ? "bg-primary/20 text-primary"
                : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08] hover:text-foreground"
            )}
          >
            {tab.label}
            {tab.key === "all" && (
              <span className="ml-1.5 rounded-full bg-primary/30 px-1.5 text-[10px]">
                {activeCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 卡片网格 */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <PredictionCard key={event.id} event={event} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-sm text-muted-foreground">
            该分类暂无竞猜活动
          </div>
        )}
      </div>

      {/* 排行榜 */}
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
        {/* 标题 + 类型切换 + 时间切换 */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Crown className="h-4 w-4 text-yellow-400" />
            竞猜排行榜
          </div>
          <div className="flex items-center gap-2">
            {/* 用户榜 / KOL 榜 */}
            <div className="flex gap-1 rounded-lg bg-white/[0.04] p-0.5">
              <button
                onClick={() => setLbType("user")}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-all",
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
                  "rounded-md px-3 py-1 text-xs font-medium transition-all",
                  lbType === "kol"
                    ? "bg-white/[0.1] text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                KOL 榜
              </button>
            </div>
            {/* 日 / 周 / 月 */}
            <div className="flex gap-1 rounded-lg bg-white/[0.04] p-0.5">
              {leaderboardTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setLbPeriod(tab.key)}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-medium transition-all",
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

        {/* 用户排行榜 */}
        {lbType === "user" && (
          <div className="space-y-2">
            {mockLeaderboards[lbPeriod].map((user) => (
              <div
                key={user.userId}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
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
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-xs font-bold">
                  {user.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-sm font-medium">{user.username}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">
                    胜率{" "}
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

        {/* KOL 胜率排行榜 */}
        {lbType === "kol" && (
          <div className="space-y-2">
            {mockKOLLeaderboards[lbPeriod].map((kol) => (
              <Link
                key={kol.kolId}
                href={`/kol/${kol.kolId}`}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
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
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400/30 to-orange-400/10 text-xs font-bold">
                  {kol.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium">{kol.name}</span>
                    {kol.isVerified && (
                      <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                    )}
                  </div>
                  <div className="mt-0.5 flex gap-1">
                    {kol.focusCoins.map((coin) => (
                      <span
                        key={coin}
                        className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-muted-foreground"
                      >
                        {coin}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">
                    胜率{" "}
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

      <div className="h-4" />
    </div>
  );
}
