"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/user-store";
import { coins } from "@/data/mock-coins";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";
import { ArrowLeft, Save, RotateCcw, Check } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const router = useRouter();
  const { preferences, updatePreferences, resetOnboarding } = useUserStore();

  const [selectedCoins, setSelectedCoins] = useState<string[]>(preferences?.favoriteCoins || []);
  const [tradingStyle, setTradingStyle] = useState(preferences?.tradingStyle || "both");
  const [timeframe, setTimeframe] = useState(preferences?.timeframe || "mixed");
  const [experienceLevel, setExperienceLevel] = useState(preferences?.experienceLevel || "beginner");
  const [saved, setSaved] = useState(false);

  const toggleCoin = (symbol: string) => {
    setSelectedCoins((prev) =>
      prev.includes(symbol) ? prev.filter((c) => c !== symbol) : [...prev, symbol]
    );
  };

  const handleSave = () => {
    updatePreferences({
      userId: "current-user",
      favoriteCoins: selectedCoins,
      tradingStyle,
      timeframe,
      experienceLevel,
      interests: preferences?.interests || [],
      riskTolerance: preferences?.riskTolerance || "moderate",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <Link href="/profile" className="rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-xl font-bold">设置</h1>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Favorite Coins */}
        <GlassCard className="p-6">
          <h2 className="mb-4 font-semibold">关注币种</h2>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {coins.map((coin) => (
              <button
                key={coin.symbol}
                onClick={() => toggleCoin(coin.symbol)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all",
                  selectedCoins.includes(coin.symbol)
                    ? "border-primary/40 bg-primary/10"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                )}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold"
                  style={{ backgroundColor: `${coin.color}20`, color: coin.color }}
                >
                  {coin.symbol.slice(0, 2)}
                </div>
                <span className="text-[10px]">{coin.symbol}</span>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Trading Style */}
        <GlassCard className="p-6">
          <h2 className="mb-4 font-semibold">交易类型</h2>
          <div className="flex gap-3">
            {[
              { value: "spot" as const, label: "现货" },
              { value: "futures" as const, label: "合约" },
              { value: "both" as const, label: "都有" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setTradingStyle(opt.value)}
                className={cn(
                  "flex-1 rounded-xl border py-3 text-sm font-medium transition-all",
                  tradingStyle === opt.value
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-white/[0.12]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Time Frame */}
        <GlassCard className="p-6">
          <h2 className="mb-4 font-semibold">时间框架</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "scalp" as const, label: "超短线" },
              { value: "swing" as const, label: "波段" },
              { value: "longterm" as const, label: "长线" },
              { value: "mixed" as const, label: "混合" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setTimeframe(opt.value)}
                className={cn(
                  "rounded-xl border py-3 text-sm font-medium transition-all",
                  timeframe === opt.value
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-white/[0.12]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Experience */}
        <GlassCard className="p-6">
          <h2 className="mb-4 font-semibold">经验水平</h2>
          <div className="space-y-2">
            {[
              { value: "beginner" as const, label: "新手入门" },
              { value: "intermediate" as const, label: "有一定经验" },
              { value: "advanced" as const, label: "资深交易者" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setExperienceLevel(opt.value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all",
                  experienceLevel === opt.value
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-white/[0.12]"
                )}
              >
                {opt.label}
                {experienceLevel === opt.value && <Check className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className={cn(
              "flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all",
              saved
                ? "bg-success text-white"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? "已保存" : "保存设置"}
          </button>
          <button
            onClick={() => {
              resetOnboarding();
              router.push("/onboarding");
            }}
            className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            重新配置
          </button>
        </div>
      </div>
    </div>
  );
}
