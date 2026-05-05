"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/stores/user-store";
import { coins } from "@/data/mock-coins";
import { Sparkles, ArrowRight, ArrowLeft, Check } from "lucide-react";

type Step = 1 | 2 | 3 | 4;

export default function OnboardingPage() {
  const router = useRouter();
  const { updatePreferences, completeOnboarding } = useUserStore();

  const [step, setStep] = useState<Step>(1);
  const [selectedCoins, setSelectedCoins] = useState<string[]>([]);
  const [tradingStyle, setTradingStyle] = useState<"spot" | "futures" | "both">("both");
  const [timeframe, setTimeframe] = useState<"scalp" | "swing" | "longterm" | "mixed">("mixed");
  const [experienceLevel, setExperienceLevel] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [interests, setInterests] = useState<string[]>([]);

  const toggleCoin = (symbol: string) => {
    setSelectedCoins((prev) =>
      prev.includes(symbol) ? prev.filter((c) => c !== symbol) : [...prev, symbol]
    );
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleComplete = () => {
    updatePreferences({
      userId: "current-user",
      favoriteCoins: selectedCoins,
      tradingStyle,
      timeframe,
      experienceLevel,
      interests,
      riskTolerance: "moderate",
    });
    completeOnboarding();
    router.push("/home");
  };

  const canProceed = () => {
    switch (step) {
      case 1: return selectedCoins.length > 0;
      case 2: return true;
      case 3: return true;
      case 4: return interests.length > 0;
    }
  };

  const interestOptions = [
    { id: "technical", label: "技术分析", emoji: "📊" },
    { id: "macro", label: "宏观经济", emoji: "🌍" },
    { id: "defi", label: "DeFi", emoji: "🏦" },
    { id: "nfts", label: "NFTs", emoji: "🎨" },
    { id: "memecoins", label: "Meme 币", emoji: "🐕" },
    { id: "onchain", label: "链上数据", emoji: "⛓️" },
    { id: "trading", label: "实盘交易", emoji: "💹" },
    { id: "research", label: "项目研究", emoji: "🔬" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ai/20 bg-ai/5 px-4 py-2 text-sm text-ai">
            <Sparkles className="h-4 w-4" />
            AI 个性化配置
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {step === 1 && "你关注哪些币种？"}
            {step === 2 && "你的交易风格"}
            {step === 3 && "你的经验水平"}
            {step === 4 && "你感兴趣的领域"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {step === 1 && "选择你感兴趣的加密货币，AI 将为你定制内容"}
            {step === 2 && "帮助 AI 理解你的交易偏好"}
            {step === 3 && "我们会根据你的水平调整内容深度"}
            {step === 4 && "选择你想深入学习的领域"}
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                s === step ? "w-8 bg-primary" : s < step ? "w-8 bg-primary/40" : "w-8 bg-white/[0.08]"
              )}
            />
          ))}
        </div>

        {/* Step 1: Coin Selection */}
        {step === 1 && (
          <div className="grid grid-cols-4 gap-3">
            {coins.map((coin) => (
              <button
                key={coin.symbol}
                onClick={() => toggleCoin(coin.symbol)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-2xl border p-4 transition-all duration-200",
                  selectedCoins.includes(coin.symbol)
                    ? "border-primary/40 bg-primary/10 shadow-lg shadow-primary/5"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                )}
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: `${coin.color}20`, color: coin.color }}
                >
                  {coin.symbol.slice(0, 2)}
                </div>
                <span className="text-xs font-medium">{coin.symbol}</span>
                {selectedCoins.includes(coin.symbol) && (
                  <Check className="h-3 w-3 text-primary" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Trading Style */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">交易类型</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "spot" as const, label: "现货", desc: "买入持有" },
                  { value: "futures" as const, label: "合约", desc: "杠杆交易" },
                  { value: "both" as const, label: "都有", desc: "混合策略" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTradingStyle(opt.value)}
                    className={cn(
                      "rounded-2xl border p-4 text-center transition-all",
                      tradingStyle === opt.value
                        ? "border-primary/40 bg-primary/10"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                    )}
                  >
                    <div className="text-sm font-medium">{opt.label}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">时间框架</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "scalp" as const, label: "超短线", desc: "分钟到小时级别" },
                  { value: "swing" as const, label: "波段", desc: "天到周级别" },
                  { value: "longterm" as const, label: "长线", desc: "月到年级别" },
                  { value: "mixed" as const, label: "混合", desc: "多种时间框架" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTimeframe(opt.value)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all",
                      timeframe === opt.value
                        ? "border-primary/40 bg-primary/10"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                    )}
                  >
                    <div className="text-sm font-medium">{opt.label}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Experience Level */}
        {step === 3 && (
          <div className="space-y-3">
            {[
              {
                value: "beginner" as const,
                label: "新手入门",
                desc: "刚开始接触加密货币，需要基础知识讲解",
                icon: "🌱",
              },
              {
                value: "intermediate" as const,
                label: "有一定经验",
                desc: "了解基本概念，正在学习技术分析和策略",
                icon: "📈",
              },
              {
                value: "advanced" as const,
                label: "资深交易者",
                desc: "熟练掌握各种分析方法，寻求高级策略和观点",
                icon: "🏆",
              },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setExperienceLevel(opt.value)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all",
                  experienceLevel === opt.value
                    ? "border-primary/40 bg-primary/10"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                )}
              >
                <span className="text-3xl">{opt.icon}</span>
                <div>
                  <div className="font-medium">{opt.label}</div>
                  <div className="mt-0.5 text-sm text-muted-foreground">{opt.desc}</div>
                </div>
                {experienceLevel === opt.value && (
                  <Check className="ml-auto h-5 w-5 text-primary" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Step 4: Interests */}
        {step === 4 && (
          <div className="grid grid-cols-2 gap-3">
            {interestOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => toggleInterest(opt.id)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                  interests.includes(opt.id)
                    ? "border-primary/40 bg-primary/10"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                )}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className="text-sm font-medium">{opt.label}</span>
                {interests.includes(opt.id) && (
                  <Check className="ml-auto h-4 w-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as Step)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              上一步
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as Step)}
              disabled={!canProceed()}
              className={cn(
                "flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all",
                canProceed()
                  ? "hover:bg-primary/90"
                  : "cursor-not-allowed opacity-40"
              )}
            >
              下一步
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={!canProceed()}
              className={cn(
                "flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-medium text-white transition-all",
                canProceed()
                  ? "hover:shadow-lg hover:shadow-primary/20"
                  : "cursor-not-allowed opacity-40"
              )}
            >
              <Sparkles className="h-4 w-4" />
              开始体验
            </button>
          )}
        </div>

        {/* Skip */}
        <div className="mt-4 text-center">
          <button
            onClick={() => {
              completeOnboarding();
              router.push("/home");
            }}
            className="text-xs text-muted-foreground/50 transition-colors hover:text-muted-foreground"
          >
            跳过设置，稍后配置
          </button>
        </div>
      </div>
    </div>
  );
}
