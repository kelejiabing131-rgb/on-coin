"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/stores/user-store";
import {
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  Shield,
  Zap,
  ChevronRight,
  Play,
  ArrowRight,
  BarChart3,
  Users,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const features = [
  {
    icon: Sparkles,
    title: "AI 智能字幕",
    description: "KOL 说的每一句话，AI 实时翻译成你能懂的分析语言。术语解释、历史数据、反面观点——不再听不懂。",
    color: "text-ai",
    bg: "bg-ai/10",
    glow: "shadow-ai/5",
  },
  {
    icon: Target,
    title: "AI 答题卡",
    description: "KOL 发表观点时自动弹出答题卡，你选「同意/不同意」，市场验证后告诉你对不对。每一次判断都变成学习。",
    color: "text-primary",
    bg: "bg-primary/10",
    glow: "shadow-primary/5",
  },
  {
    icon: Brain,
    title: "认知画像",
    description: "基于你的答题和行为，AI 分析你的交易思维——逻辑、情绪、技术、宏观、趋势、逆向六大维度，看到真实的自己。",
    color: "text-secondary",
    bg: "bg-secondary/10",
    glow: "shadow-secondary/5",
  },
  {
    icon: Shield,
    title: "启发式提问",
    description: "当 AI 检测到你可能被情绪驱动时，会温和地问你一个反向问题，帮你在做决定前多想一步。",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    glow: "shadow-yellow-400/5",
  },
];

const stats = [
  { number: "2.3x", label: "用户判断准确率平均提升" },
  { number: "89%", label: "的用户认为 AI 帮助他们避免了冲动交易" },
  { number: "15k+", label: "答题卡已被回答，持续产生认知数据" },
];

const steps = [
  {
    step: "01",
    title: "选择你关注的币种和风格",
    description: "告诉 AI 你交易什么、怎么交易，AI 会据此为你个性化所有内容。",
  },
  {
    step: "02",
    title: "看直播，AI 帮你理解和思考",
    description: "智能字幕翻译观点，答题卡锻炼判断力，弹幕展示群体观点。",
  },
  {
    step: "03",
    title: "每周看到自己的成长",
    description: "认知画像追踪你的进步，AI 复盘每场直播，你的每一次判断都在让自己变强。",
  },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    setMounted(true);
    // 在客户端读取 store，避免 SSR 水合冲突
    setOnboarded(useUserStore.getState().hasCompletedOnboarding);
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center animate-fade-in">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <span className="text-2xl font-bold">On<span className="text-gradient">Coin</span></span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* 背景光效 */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/[0.04] blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[600px] w-[600px] -translate-x-1/3 translate-y-1/3 rounded-full bg-secondary/[0.04] blur-[120px]" />
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-ai/[0.03] blur-[100px]" />
      </div>

      {/* 导航栏 */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            On<span className="text-gradient">Coin</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            登录
          </Link>
          <Link
            href={onboarded ? "/home" : "/onboarding"}
            className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
          >
            开始使用
          </Link>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-20 pt-16 text-center md:pt-24">
        <div
          className={cn(
            "transition-all duration-1000",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {/* 标签 */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ai/20 bg-ai/5 px-4 py-1.5 text-xs text-ai">
            <Zap className="h-3 w-3" />
            AI 驱动的加密货币学习新范式
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            看直播不只是听，
            <br />
            <span className="text-gradient">是让自己变强。</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            OnCoin 用 AI 把每一场加密货币直播变成你的个性化课堂。
            <br className="hidden md:block" />
            不教你买什么，而是帮你学会<span className="text-foreground font-medium">怎么想</span>。
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href={onboarded ? "/home" : "/onboarding"}
              className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary/80 px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/30"
            >
              免费开始
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-3.5 text-sm text-muted-foreground transition-all hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-foreground">
              <Play className="h-4 w-4" />
              看看 demo
            </button>
          </div>
        </div>

        {/* 模拟直播间预览 */}
        <div
          className={cn(
            "mx-auto mt-16 max-w-4xl transition-all delay-300 duration-1000",
            mounted ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
        >
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] shadow-2xl">
            {/* 模拟播放器头部 */}
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                <div className="h-3 w-3 rounded-full bg-success/60" />
              </div>
              <div className="flex-1 text-center text-xs text-muted-foreground">OnCoin 直播间</div>
            </div>

            {/* 模拟直播间内容 */}
            <div className="relative aspect-video bg-gradient-to-br from-background via-card to-background p-6">
              {/* 模拟视频区域 */}
              <div className="absolute inset-6 rounded-xl bg-white/[0.02]">
                {/* K 线模拟 */}
                <svg className="h-full w-full opacity-30" viewBox="0 0 400 200">
                  <polyline
                    points="20,150 60,130 80,140 120,90 160,100 180,60 220,80 260,40 300,55 340,30 380,45"
                    fill="none"
                    stroke="hsl(192, 91%, 56%)"
                    strokeWidth="2"
                  />
                  <polyline
                    points="20,150 60,130 80,140 120,90 160,100 180,60 220,80 260,40 300,55 340,30 380,45"
                    fill="url(#grad)"
                    strokeWidth="0"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(192, 91%, 56%)" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="hsl(192, 91%, 56%)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* 模拟 AI 字幕栏 */}
                <div className="absolute inset-x-6 bottom-6">
                  <div className="ai-glow rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-ai" />
                      <span className="text-[10px] font-medium text-ai">AI 智能字幕</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      KOL 提到 BTC 在 $67k 形成
                      <span className="font-medium text-foreground"> 双顶形态</span>
                      ，历史上 83% 的双顶突破后会有
                      <span className="font-medium text-destructive"> 12-18% 的回调</span>。
                      建议关注 $65k 支撑位。
                    </p>
                  </div>
                </div>

                {/* 模拟答题卡 */}
                <div className="absolute right-6 top-6 w-56">
                  <div className="rounded-xl border border-primary/20 bg-card/90 p-3 backdrop-blur-xl">
                    <div className="flex items-center gap-1.5 text-[10px] text-primary">
                      <Target className="h-3 w-3" />
                      答题卡
                    </div>
                    <p className="mt-1.5 text-xs font-medium">BTC 将在 1 周内跌破 $65k？</p>
                    <div className="mt-2 flex gap-2">
                      <div className="flex-1 rounded-lg bg-success/10 py-1.5 text-center text-[10px] text-success">同意</div>
                      <div className="flex-1 rounded-lg bg-destructive/10 py-1.5 text-center text-[10px] text-destructive">不同意</div>
                    </div>
                  </div>
                </div>

                {/* LIVE 标志 */}
                <div className="absolute left-6 top-6 flex items-center gap-1.5 rounded-lg bg-destructive/90 px-2.5 py-1 text-[10px] font-medium text-white">
                  <div className="h-1.5 w-1.5 rounded-full bg-white live-indicator" />
                  LIVE
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心理念 */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-20">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            不是告诉你<span className="text-muted-foreground">「买什么」</span>，
            <br />
            而是帮你学会<span className="text-gradient">「怎么想」</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            大多数人亏钱不是因为信息不够，而是因为思考方式有偏差。
            <br />
            OnCoin 的 AI 不给交易建议，而是在直播过程中训练你的判断力。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={cn(
                  "group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all hover:border-white/[0.1] hover:bg-white/[0.04]",
                  `hover:shadow-xl ${f.glow}`
                )}
              >
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", f.bg)}>
                  <Icon className={cn("h-5 w-5", f.color)} />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 数据佐证 */}
      <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.01]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-6 py-16 md:flex-row md:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-extrabold text-gradient">{s.number}</div>
              <p className="mt-2 max-w-[200px] text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 使用流程 */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">三步开始你的成长</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <span className="text-3xl font-extrabold text-white/[0.06]">{s.step}</span>
              <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 最终 CTA */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pb-24 pt-8 text-center">
        <div className="rounded-3xl border border-ai/15 bg-gradient-to-br from-ai/5 via-transparent to-primary/5 p-10 md:p-14">
          <Sparkles className="mx-auto h-8 w-8 text-ai" />
          <h2 className="mt-4 text-2xl font-bold md:text-3xl">
            每看一场直播，
            <br />
            就多一次成长。
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            加入 OnCoin，让 AI 把你每一次观看直播的时间，变成对交易思维的实质性提升。
          </p>
          <Link
            href={onboarded ? "/home" : "/onboarding"}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary/80 px-10 py-4 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/30"
          >
            立即开始，免费使用
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 text-xs text-muted-foreground/50">
          © 2024 OnCoin. AI 驱动的加密货币直播学习平台。
        </div>
      </section>
    </div>
  );
}
