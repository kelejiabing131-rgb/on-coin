"use client";

import { useState } from "react";
import { useUserStore } from "@/stores/user-store";
import { mockCognitiveProfile, mockWeeklyProfiles } from "@/data/mock-cognitive-profile";
import { mockQuizCards } from "@/data/mock-quiz";
import { mockStreams } from "@/data/mock-streams";
import { mockKOLs } from "@/data/mock-kols";
import { followedKOLIds, followedUsers } from "@/data/mock-follows";
import { CognitiveProfileChart } from "@/components/ai/cognitive-profile-chart";
import { ViewpointBalance } from "@/components/profile/viewpoint-balance";
import { StreamCard } from "@/components/stream/stream-card";
import { CoinBadge } from "@/components/shared/coin-badge";
import { GlassCard } from "@/components/shared/glass-card";
import { cn, timeAgo, formatNumber } from "@/lib/utils";
import {
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  Award,
  Settings,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Lightbulb,
  History,
  Radio,
  Clock,
  Play,
  Wallet,
  Gift,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Search,
  Shield,
  BarChart3,
  FlaskConical,
  Heart,
  Diamond,
} from "lucide-react";
import Link from "next/link";

/** AI 每周建议 — 丰富的可展开内容 */
const weeklyRecommendations = [
  {
    title: "培养逆向思维：学会在看涨时找反面论据",
    dimension: "逆向思维",
    dimensionScore: 35,
    icon: Shield,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    summary: "你的逆向思维得分只有 35，在所有维度中最低。你倾向于跟随市场情绪，这容易让你在顶部追高、底部割肉。",
    details: [
      {
        subtitle: "为什么这很重要",
        content: "历史数据表明，当市场一致看涨时，往往是风险最高的时候。2021 年 11 月 BTC 到 $69k 时，90% 的人在喊 $100k——结果跌到了 $16k。如果你能在那时问自己「如果错了会怎样」，你可能会提前止盈。",
      },
      {
        subtitle: "具体练习方法",
        content: "每次你想做多（买入）时，花 2 分钟写下 3 个可能导致下跌的原因。比如你想买 BTC，写下：「①美联储可能加息 ②鲸鱼在转币到交易所 ③周线 RSI 已超买」。不是说不买，而是让你买得更清醒。",
      },
      {
        subtitle: "推荐直播",
        content: "关注「宏观巨鲸」的直播——他经常在市场狂热时提出冷静的反面分析，观看他的思考方式可以帮你建立逆向思维。",
      },
    ],
  },
  {
    title: "加强宏观分析：理解大环境对币价的影响",
    dimension: "宏观理解",
    dimensionScore: 58,
    icon: BarChart3,
    color: "text-primary",
    bg: "bg-primary/10",
    summary: "你的宏观得分 58，说明你主要靠技术面做判断，较少考虑宏观经济。但加密市场跟美联储政策、全球流动性的关联越来越紧密。",
    details: [
      {
        subtitle: "你错过了什么",
        content: "上周你在答题中判断 BTC 会继续涨，但忽略了当天 CPI 数据高于预期（意味着通胀高 → 美联储更可能加息 → 利空加密市场）。最终 BTC 当天跌了 4%。如果你看了 CPI 数据，这次判断大概率不会错。",
      },
      {
        subtitle: "每天花 5 分钟做这件事",
        content: "打开 app 的时候先看一眼今天有没有重要经济数据发布（非农、CPI、美联储会议）。如果有，在做交易判断前先思考：这个数据好于/差于预期会怎样影响市场？这个习惯能让你的判断准确率提升 15-20%。",
      },
      {
        subtitle: "重点关注这几个指标",
        content: "①美联储利率决议（每 6 周一次）②CPI 通胀数据（每月）③非农就业数据（每月第一个周五）④美元指数 DXY（美元强 = 加密弱）。不需要深入研究，只需要知道方向。",
      },
    ],
  },
  {
    title: "控制情绪交易：市场波动时保持冷静",
    dimension: "情绪控制",
    dimensionScore: 45,
    icon: Brain,
    color: "text-destructive",
    bg: "bg-destructive/10",
    summary: "你的情绪得分 45（越低越好），本周比上周好了 7 分。但在 BTC 急跌 5% 那天，你在 10 分钟内改变了之前持续 3 天的看多判断——这是典型的恐慌驱动决策。",
    details: [
      {
        subtitle: "你的情绪触发点",
        content: "根据你的答题记录，你在价格下跌超过 3% 时最容易改变判断。上周有 2 次：BTC 从 $67k 跌到 $65k 时你改看空，ETH 从 $3.5k 跌到 $3.3k 时你也改看空。但两次价格最终都反弹了。",
      },
      {
        subtitle: "10 分钟规则",
        content: "当市场突然大跌让你想改变判断时，给自己一个规则：等 10 分钟再决定。在这 10 分钟里，问自己：「导致我改变想法的是新的数据/信息，还是恐惧？」如果只是因为价格跌了就改判断，那就是情绪驱动——坚持原来的判断。",
      },
      {
        subtitle: "记录你的情绪日志",
        content: "每次做判断时在心里给自己打个情绪分（1-10，10 是非常恐慌/兴奋）。如果超过 7，暂停交易。这个方法听起来简单，但坚持 2 周后你会惊讶地发现自己的判断准确率明显提升。",
      },
    ],
  },
  {
    title: "精进技术分析：从单一指标到多指标交叉验证",
    dimension: "技术分析",
    dimensionScore: 81,
    icon: TrendingUp,
    color: "text-success",
    bg: "bg-success/10",
    summary: "技术分析是你的强项（81 分），但你过度依赖 RSI 单一指标。本周 18 次引用技术指标中有 12 次都是 RSI——多指标交叉验证能让你的准确率从 72% 提升到 85% 以上。",
    details: [
      {
        subtitle: "你当前的盲点",
        content: "你上周判断 SOL 超卖会反弹（基于 RSI < 30），但忽略了 MACD 仍然死叉 + 成交量在萎缩。最终 SOL 继续跌了 8%。如果你同时看了这三个指标，会发现只有 RSI 看多，MACD 和成交量都不支持——2:1 反对反弹。",
      },
      {
        subtitle: "推荐组合：RSI + MACD + 成交量",
        content: "买入信号：RSI 从超卖区回升 + MACD 金叉 + 成交量放大，三个同时满足才操作。本周直播中「加密之王」有讲过这个组合方法，你可以去回放看 32:15 那段。",
      },
      {
        subtitle: "本周练习目标",
        content: "在接下来 5 次答题中，尝试用至少 2 个指标来支持你的判断，并在心里说出「RSI 显示 XX，MACD 显示 XX，所以我判断 XX」。这样做能逐步养成多维度分析的习惯。",
      },
    ],
  },
];

export default function ProfilePage() {
  const { user, preferences } = useUserStore();
  const profile = mockCognitiveProfile;
  const [walletTab, setWalletTab] = useState<"usdt" | "diamond">("usdt");

  // 有新结果的答题数（已验证/已推翻 = 有结果需要查看）
  const newResultCount = mockQuizCards.filter((q) => q.result === "validated" || q.result === "debunked").length;

  return (
    <div className="p-6 md:p-8">
      {/* User Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/40 text-2xl font-bold">
            {user?.username?.[0] || "U"}
          </div>
          <div>
            <h1 className="text-xl font-bold">{user?.username || "用户"}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {preferences ? `偏好: ${preferences.favoriteCoins.join(", ")}` : "未设置偏好"}
            </p>
          </div>

          {/* 我的关注 — 与头像平行 */}
          <Link
            href="/profile/follows"
            className="flex h-16 items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 transition-all hover:border-white/[0.1] hover:bg-white/[0.06]"
          >
            <Heart className="h-5 w-5 text-primary" />
            <div>
              <div className="text-sm font-semibold">我的关注</div>
              <div className="text-xs text-muted-foreground">{followedKOLIds.length + followedUsers.length} 人</div>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground/30" />
          </Link>
        </div>
        <Link
          href="/profile/settings"
          className="flex items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Settings className="h-4 w-4" />
          设置
        </Link>
      </div>

      {/* 钱包 */}
      <section className="mb-8">
        <GlassCard className="overflow-hidden">
          {/* 钱包 Tab 切换 */}
          <div className="flex border-b border-white/[0.06]">
            <button
              onClick={() => setWalletTab("usdt")}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium transition-colors",
                walletTab === "usdt"
                  ? "border-b-2 border-primary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Wallet className="h-4 w-4" />
              USDT 余额
            </button>
            <button
              onClick={() => setWalletTab("diamond")}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium transition-colors",
                walletTab === "diamond"
                  ? "border-b-2 border-cyan-400 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Diamond className="h-4 w-4 text-cyan-400" />
              钻石
            </button>
          </div>

          {/* USDT 余额 */}
          {walletTab === "usdt" && (
            <>
              <div className="relative p-6">
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/10 blur-[60px]" />
                <div className="absolute bottom-0 left-1/2 h-24 w-24 rounded-full bg-secondary/10 blur-[50px]" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      充值余额
                    </div>
                    <div className="mt-2 text-3xl font-bold tracking-tight">
                      1,258.<span className="text-xl text-muted-foreground">60</span>
                      <span className="ml-1.5 text-base font-medium text-muted-foreground">USDT</span>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs">
                      <span className="text-muted-foreground">≈ 0.0187 BTC</span>
                      <span className="rounded-full bg-success/10 px-2 py-0.5 text-success">+32.50 本月</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 transition-all hover:bg-white/[0.06]">
                      <Plus className="h-4 w-4 text-primary" />
                      <span className="text-[10px] text-muted-foreground">充值</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 transition-all hover:bg-white/[0.06]">
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">提现</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 充值/消费记录 */}
              <div className="border-t border-white/[0.06] px-6 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-sm font-medium">
                    <Gift className="h-4 w-4 text-yellow-400" />
                    打赏记录
                  </h3>
                  <button className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                    查看全部 <ChevronRight className="ml-0.5 inline h-3 w-3" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {[
                    { kol: "加密之王", amount: 50, time: "2小时前", stream: "BTC 周线分析" },
                    { kol: "短线之神", amount: 100, time: "昨天", stream: "实盘直播：ETH 合约交易" },
                    { kol: "DeFi 大师", amount: 20, time: "3天前", stream: "DeFi 新协议拆解" },
                    { kol: "宏观巨鲸", amount: 30, time: "5天前", stream: "美联储议息前瞻" },
                  ].map((record, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/[0.03]">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400/10">
                        <Gift className="h-3.5 w-3.5 text-yellow-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-medium">{record.kol}</span>
                          <ArrowUpRight className="h-3 w-3 text-muted-foreground/40" />
                        </div>
                        <span className="text-xs text-muted-foreground">{record.stream}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-yellow-400">-{record.amount} USDT</div>
                        <div className="text-[10px] text-muted-foreground">{record.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 钻石余额 */}
          {walletTab === "diamond" && (
            <>
              <div className="relative p-6">
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-400/10 blur-[60px]" />
                <div className="absolute bottom-0 left-1/2 h-24 w-24 rounded-full bg-cyan-400/5 blur-[50px]" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      活动获得
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-bold tracking-tight">12,350</span>
                      <Diamond className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs">
                      <span className="text-muted-foreground">≈ 123.50 USDT</span>
                      <span className="rounded-full bg-success/10 px-2 py-0.5 text-success">+2,800 本周</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href="/activities"
                      className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 transition-all hover:bg-white/[0.06]"
                    >
                      <Target className="h-4 w-4 text-cyan-400" />
                      <span className="text-[10px] text-muted-foreground">去竞猜</span>
                    </Link>
                    <button className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 transition-all hover:bg-white/[0.06]">
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">兑换</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 钻石获得记录 */}
              <div className="border-t border-white/[0.06] px-6 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-sm font-medium">
                    <Diamond className="h-4 w-4 text-cyan-400" />
                    获得记录
                  </h3>
                  <button className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                    查看全部 <ChevronRight className="ml-0.5 inline h-3 w-3" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {[
                    { source: "竞猜猜对", detail: "BTC 守住 $66,000", amount: 1200, time: "3小时前" },
                    { source: "竞猜猜对", detail: "SUI 突破 $1.30", amount: 800, time: "昨天" },
                    { source: "连胜奖励", detail: "3 连胜额外奖励", amount: 500, time: "昨天" },
                    { source: "每日签到", detail: "连续签到 7 天", amount: 300, time: "2天前" },
                  ].map((record, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/[0.03]">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/10">
                        <Diamond className="h-3.5 w-3.5 text-cyan-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium">{record.source}</div>
                        <span className="text-xs text-muted-foreground">{record.detail}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-cyan-400">+{formatNumber(record.amount)}</div>
                        <div className="text-[10px] text-muted-foreground">{record.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </GlassCard>
      </section>

      {/* 成长入口 */}
      <Link href="/profile/growth">
        <GlassCard hover className="mb-8 overflow-hidden">
          <div className="relative flex items-center justify-between p-5">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-ai/5 to-transparent" />
            <div className="relative flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ai/10">
                <TrendingUp className="h-5 w-5 text-ai" />
              </div>
              <div>
                <h2 className="font-semibold">我的成长</h2>
                <p className="text-xs text-muted-foreground">准确率趋势、模拟收益对比、平台排名</p>
              </div>
            </div>
            <ChevronRight className="relative h-5 w-5 text-muted-foreground/30" />
          </div>
        </GlassCard>
      </Link>

      {/* 策略沙盒 + 回测记录 */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <Link href="/profile/sandbox">
          <GlassCard hover className="h-full overflow-hidden">
            <div className="relative flex items-center justify-between p-5">
              <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-ai/5 to-transparent" />
              <div className="relative flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ai/10">
                  <FlaskConical className="h-5 w-5 text-ai" />
                </div>
                <div>
                  <h2 className="font-semibold">策略沙盒</h2>
                  <p className="text-xs text-muted-foreground">自定义参数，模拟回测</p>
                </div>
              </div>
              <ChevronRight className="relative h-5 w-5 text-muted-foreground/30" />
            </div>
          </GlassCard>
        </Link>
        <Link href="/profile/backtest-history">
          <GlassCard hover className="h-full overflow-hidden">
            <div className="relative flex items-center justify-between p-5">
              <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary/5 to-transparent" />
              <div className="relative flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <FlaskConical className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">回测记录</h2>
                  <p className="text-xs text-muted-foreground">AI 策略沙盒回测历史</p>
                </div>
              </div>
              <ChevronRight className="relative h-5 w-5 text-muted-foreground/30" />
            </div>
          </GlassCard>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Cognitive Profile */}
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/10">
              <Brain className="h-4 w-4 text-ai" />
            </div>
            <div>
              <h2 className="font-semibold">认知画像</h2>
              <p className="text-xs text-muted-foreground">第 {profile.weekOf} 周</p>
            </div>
            <span className="ml-auto rounded-full bg-ai/10 px-2 py-0.5 text-[10px] text-ai">
              <Sparkles className="mr-1 inline h-3 w-3" />
              AI 生成
            </span>
          </div>

          <CognitiveProfileChart profile={profile} />

          <div className="mt-4 rounded-xl bg-white/[0.03] p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>
          </div>
        </GlassCard>

        {/* Stats & Recommendations */}
        <div className="space-y-4">
          {/* Quick Stats - 可点击 */}
          <div className="grid grid-cols-2 gap-3">
            <Link href="/profile/quiz-history">
              <GlassCard hover className="relative p-4">
                {/* 有新结果时显示红点 */}
                {newResultCount > 0 && (
                  <div className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
                    {newResultCount}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-xs text-muted-foreground">答题准确率</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/30" />
                </div>
                <div className="mt-2 text-2xl font-bold text-primary">{profile.quizAccuracy}%</div>
                <div className="text-xs text-muted-foreground">共 {profile.totalQuizzes} 道题</div>
              </GlassCard>
            </Link>

            <Link href="/profile/logic-score">
              <GlassCard hover className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-xs text-muted-foreground">逻辑得分</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/30" />
                </div>
                <div className="mt-2 text-2xl font-bold text-success">{profile.dimensions.logic}</div>
                <div className="text-xs text-muted-foreground">
                  较上周 {profile.previousWeek ? (profile.dimensions.logic > profile.previousWeek.logic ? "↑" : "↓") : "-"}
                </div>
              </GlassCard>
            </Link>

            <Link href="/profile/technical-score">
              <GlassCard hover className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-secondary" />
                    <span className="text-xs text-muted-foreground">技术分析</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/30" />
                </div>
                <div className="mt-2 text-2xl font-bold text-secondary">{profile.dimensions.technical}</div>
                <div className="text-xs text-muted-foreground">你的强项</div>
              </GlassCard>
            </Link>

            <Link href="/profile/learning">
              <GlassCard hover className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-yellow-400" />
                    <span className="text-xs text-muted-foreground">学习天数</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/30" />
                </div>
                <div className="mt-2 text-2xl font-bold text-yellow-400">14</div>
                <div className="text-xs text-muted-foreground">连续学习</div>
              </GlassCard>
            </Link>
          </div>

          {/* AI 每周建议 — 可展开 */}
          <GlassCard className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-ai" />
              <h3 className="text-sm font-semibold">AI 每周建议</h3>
              <span className="ml-auto rounded-full bg-ai/10 px-2 py-0.5 text-[9px] text-ai">
                基于本周数据
              </span>
            </div>
            <div className="space-y-2.5">
              {weeklyRecommendations.map((rec, i) => (
                <ExpandableRecommendation key={i} rec={rec} index={i} />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* 观点平衡度 */}
      <div className="mt-6">
        <ViewpointBalance />
      </div>

      {/* Watch History - 观看历史 */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <History className="h-5 w-5 text-primary" />
          观看历史
        </h2>

        {/* 最近观看的 KOL */}
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">最近观看的 KOL</h3>
        <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
          {mockKOLs.map((kol) => (
            <Link
              key={kol.id}
              href={`/kol/${kol.id}`}
              className="flex flex-shrink-0 flex-col items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:-translate-y-0.5 hover:border-white/[0.1] hover:bg-white/[0.04]"
              style={{ minWidth: 120 }}
            >
              <div className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-lg font-bold",
                kol.isLive && "ring-2 ring-success ring-offset-2 ring-offset-background"
              )}>
                {kol.displayName[0]}
                {kol.isLive && (
                  <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-success">
                    <Radio className="h-2.5 w-2.5 text-white" />
                  </div>
                )}
              </div>
              <span className="text-xs font-medium">{kol.displayName}</span>
              <span className="text-[10px] text-muted-foreground">{kol.tradingStyle.split("·")[0].trim()}</span>
              {kol.isLive && (
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] text-success">直播中</span>
              )}
            </Link>
          ))}
        </div>

        {/* 最近观看的直播 */}
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">最近观看的直播</h3>
        <div className="space-y-3">
          {mockStreams.map((stream) => {
            const kol = mockKOLs.find((k) => k.id === stream.kolId);
            return (
              <Link key={stream.id} href={`/live/${stream.id}`}>
                <GlassCard hover className="flex items-center gap-4 p-4">
                  {/* 缩略图占位 */}
                  <div className="relative h-16 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="h-5 w-5 text-white/40" />
                    </div>
                    {stream.status === "live" && (
                      <div className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-destructive/90 px-1.5 py-0.5 text-[9px] font-medium text-white">
                        <div className="h-1 w-1 rounded-full bg-white live-indicator" />
                        LIVE
                      </div>
                    )}
                  </div>

                  {/* 信息 */}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{stream.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      {kol && <span>{kol.displayName}</span>}
                      <span>·</span>
                      {stream.status === "live" ? (
                        <span className="text-success">{formatNumber(stream.viewerCount)} 在看</span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {timeAgo(stream.startedAt)}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex gap-1">
                      {stream.tags.slice(0, 3).map((tag) => (
                        <CoinBadge key={tag} symbol={tag} />
                      ))}
                    </div>
                  </div>

                  <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground/30" />
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
}

/* =============================================
   可展开的 AI 建议卡片
   ============================================= */
function ExpandableRecommendation({
  rec,
  index,
}: {
  rec: (typeof weeklyRecommendations)[number];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = rec.icon;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border transition-all duration-300",
        expanded ? "border-ai/20 bg-ai/[0.03]" : "border-white/[0.06] bg-white/[0.02]"
      )}
    >
      {/* 头部 — 始终可见 */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-start gap-3 p-3 text-left transition-colors hover:bg-white/[0.02]"
      >
        <span
          className={cn(
            "mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg",
            rec.bg
          )}
        >
          <Icon className={cn("h-3.5 w-3.5", rec.color)} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold leading-snug">{rec.title}</p>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className={cn("text-[10px] font-medium", rec.color)}>
              {rec.dimension} {rec.dimensionScore}分
            </span>
          </div>
        </div>
        <ChevronDown
          className={cn(
            "mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground/40 transition-transform duration-200",
            expanded && "rotate-180"
          )}
        />
      </button>

      {/* 展开内容 */}
      <div
        className={cn(
          "transition-all duration-300",
          expanded ? "max-h-[800px] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        )}
      >
        <div className="border-t border-white/[0.04] px-3 pb-3 pt-2.5">
          {/* 总结 */}
          <div className="mb-3 rounded-lg bg-white/[0.03] p-2.5">
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {rec.summary}
            </p>
          </div>

          {/* 详细建议 */}
          <div className="space-y-3">
            {rec.details.map((detail, i) => (
              <div key={i}>
                <h4 className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-foreground/90">
                  <span className={cn("h-1 w-1 rounded-full", rec.bg.replace("/10", ""))} />
                  {detail.subtitle}
                </h4>
                <p className="text-[11px] leading-relaxed text-muted-foreground/80">
                  {detail.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
