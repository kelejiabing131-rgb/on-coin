"use client";

import { useState, useEffect } from "react";
import type { ChatMessage } from "@/types";
import { CoinBadge } from "@/components/shared/coin-badge";
import { Sparkles, Crosshair, Loader2, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface StrategyCatcherCardProps {
  msg: ChatMessage;
  onTriggerBacktest?: (strategyId: string) => void;
  onUpdateStatus?: (msgId: string, status: ChatMessage["strategyStatus"]) => void;
}

export function StrategyCatcherCard({
  msg,
  onTriggerBacktest,
  onUpdateStatus,
}: StrategyCatcherCardProps) {
  const status = msg.strategyStatus || "detecting";

  // 模拟 detecting → ready 的过渡（2秒）
  useEffect(() => {
    if (status !== "detecting") return;
    const timer = setTimeout(() => {
      onUpdateStatus?.(msg.id, "ready");
    }, 2000);
    return () => clearTimeout(timer);
  }, [status, msg.id, onUpdateStatus]);

  // backtesting → completed 自动过渡（2秒，略长于直播页 1.5 秒加载）
  useEffect(() => {
    if (status !== "backtesting") return;
    const timer = setTimeout(() => {
      onUpdateStatus?.(msg.id, "completed");
    }, 2000);
    return () => clearTimeout(timer);
  }, [status, msg.id, onUpdateStatus]);

  const handleBacktest = () => {
    if (!msg.strategyId) return;
    onUpdateStatus?.(msg.id, "backtesting");
    onTriggerBacktest?.(msg.strategyId);
  };

  return (
    <div className="my-2.5">
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border transition-all duration-300",
          status === "completed"
            ? "border-success/20 bg-success/[0.05]"
            : "border-ai/30 bg-ai/[0.08]"
        )}
      >
        {/* AI 标签条 */}
        <div
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider",
            status === "completed"
              ? "bg-success/10 text-success"
              : "bg-ai/15 text-ai"
          )}
        >
          <Crosshair className="h-3 w-3" />
          {status === "detecting" && "AI 策略捕捉器 · 正在分析..."}
          {status === "ready" && "AI 策略捕捉器 · 识别到交易策略"}
          {status === "backtesting" && "AI 策略捕捉器 · 回测中..."}
          {status === "completed" && "AI 策略捕捉器 · 回测已完成"}
        </div>

        <div className="p-3">
          {/* Detecting 状态 */}
          {status === "detecting" && (
            <div className="flex items-center gap-2 py-2">
              <Loader2 className="h-4 w-4 animate-spin text-ai" />
              <span className="text-xs text-muted-foreground">
                AI 正在分析 KOL 提到的策略...
              </span>
            </div>
          )}

          {/* Ready / Backtesting / Completed */}
          {status !== "detecting" && (
            <>
              {/* 策略名称 + 币种 */}
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 flex-shrink-0 text-ai" />
                <span className="text-sm font-bold">{msg.strategyLabel}</span>
                {msg.strategyCoin && (
                  <CoinBadge symbol={msg.strategyCoin} size="sm" />
                )}
              </div>

              {/* 策略描述 */}
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {msg.strategyDescription}
              </p>

              {/* Ready 状态 — 操作按钮 */}
              {status === "ready" && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={handleBacktest}
                    className="flex-1 rounded-lg bg-ai/20 py-2 text-xs font-bold text-ai transition-all hover:bg-ai/30"
                  >
                    一键回测 ${msg.strategyCoin}（30天）
                  </button>
                  <button
                    onClick={() => onUpdateStatus?.(msg.id, "completed")}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-muted-foreground transition-all hover:bg-white/[0.08]"
                  >
                    忽略
                  </button>
                </div>
              )}

              {/* Backtesting 状态 */}
              {status === "backtesting" && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-ai/10 px-3 py-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-ai" />
                  <span className="text-xs text-ai">正在回测 ${msg.strategyCoin} 过去 30 天数据...</span>
                </div>
              )}

              {/* Completed 状态 */}
              {status === "completed" && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-success">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  已完成回测，结果已展示在主面板
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
