"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEnergyBallStore } from "@/stores/energy-ball-store";
import { coins } from "@/data/mock-coins";
import { ChevronRight, BookOpen, Bell } from "lucide-react";

export function AISettingsWindow() {
  const {
    termExplainEnabled,
    quizAlertEnabled,
    watchedCoins,
    toggleTermExplain,
    toggleQuizAlert,
    setWatchedCoins,
  } = useEnergyBallStore();

  const toggleCoin = (symbol: string) => {
    if (watchedCoins.includes(symbol)) {
      setWatchedCoins(watchedCoins.filter((c) => c !== symbol));
    } else {
      setWatchedCoins([...watchedCoins, symbol]);
    }
  };

  return (
    <div className="flex h-full flex-col p-4">
      {/* 开关设置 */}
      <div className="space-y-3">
        {/* 术语解释 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-ai" />
            <div>
              <div className="text-xs font-medium">术语解释</div>
              <div className="text-[10px] text-muted-foreground">
                AI 自动解释直播中的专业术语
              </div>
            </div>
          </div>
          <button
            onClick={toggleTermExplain}
            className={cn(
              "relative flex-shrink-0 h-6 w-10 rounded-full transition-colors",
              termExplainEnabled ? "bg-ai/40" : "bg-white/[0.1]"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                termExplainEnabled && "translate-x-4"
              )}
            />
          </button>
        </div>

        {/* 答题提醒 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-yellow-400" />
            <div>
              <div className="text-xs font-medium">答题提醒</div>
              <div className="text-[10px] text-muted-foreground">
                KOL 观点转为答题卡时提醒你
              </div>
            </div>
          </div>
          <button
            onClick={toggleQuizAlert}
            className={cn(
              "relative flex-shrink-0 h-6 w-10 rounded-full transition-colors",
              quizAlertEnabled ? "bg-yellow-400/40" : "bg-white/[0.1]"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                quizAlertEnabled && "translate-x-4"
              )}
            />
          </button>
        </div>
      </div>

      {/* 关注币种 */}
      <div className="mt-5">
        <div className="mb-2 text-xs font-medium">关注币种</div>
        <div className="flex flex-wrap gap-1.5">
          {coins.slice(0, 10).map((c) => (
            <button
              key={c.symbol}
              onClick={() => toggleCoin(c.symbol)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                watchedCoins.includes(c.symbol)
                  ? "bg-primary/15 text-primary border border-primary/20"
                  : "bg-white/[0.04] text-muted-foreground border border-transparent hover:bg-white/[0.08]"
              )}
            >
              {c.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* 完整设置 */}
      <div className="mt-auto pt-4">
        <Link
          href="/profile/settings"
          className="flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.08] hover:text-foreground"
        >
          完整 AI 偏好设置
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
