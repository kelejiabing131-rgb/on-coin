"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { coinMap } from "@/data/mock-coins";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { SandboxPosition } from "@/types";

export function SandboxWindow() {
  const [coin] = useState("BTC");
  const coinInfo = coinMap[coin];
  const [currentPrice, setCurrentPrice] = useState(coinInfo?.price || 67234.5);
  const [balance, setBalance] = useState(10000);
  const [tradeAmount, setTradeAmount] = useState(100);
  const [position, setPosition] = useState<SandboxPosition | null>(null);

  // 模拟价格波动
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice((prev) => {
        const change = prev * (Math.random() - 0.498) * 0.002;
        return Math.round((prev + change) * 100) / 100;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // 计算持仓盈亏
  const pnl = position
    ? position.direction === "long"
      ? (currentPrice - position.entryPrice) * (position.size / position.entryPrice)
      : (position.entryPrice - currentPrice) * (position.size / position.entryPrice)
    : 0;
  const pnlPercent = position
    ? ((position.direction === "long"
        ? currentPrice - position.entryPrice
        : position.entryPrice - currentPrice) /
        position.entryPrice) *
      100
    : 0;

  const handleTrade = (direction: "long" | "short") => {
    if (position) {
      // 平仓
      setBalance((prev) => prev + position.size + pnl);
      setPosition(null);
    } else {
      // 开仓
      if (tradeAmount > balance) return;
      setBalance((prev) => prev - tradeAmount);
      setPosition({
        coin,
        direction,
        entryPrice: currentPrice,
        size: tradeAmount,
        openedAt: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="flex h-full flex-col p-4">
      {/* 当前价格 */}
      <div className="mb-4 text-center">
        <div className="text-xs text-muted-foreground">{coin}</div>
        <div className="text-2xl font-bold">
          ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div
          className={cn(
            "text-xs font-medium",
            currentPrice >= (coinInfo?.price || 0) ? "text-success" : "text-destructive"
          )}
        >
          {currentPrice >= (coinInfo?.price || 0) ? "+" : ""}
          {(((currentPrice - (coinInfo?.price || 0)) / (coinInfo?.price || 1)) * 100).toFixed(2)}%
        </div>
      </div>

      {/* 交易按钮 */}
      {!position ? (
        <>
          <div className="mb-3">
            <label className="mb-1 block text-[10px] text-muted-foreground">
              交易金额 (USDT)
            </label>
            <div className="flex gap-1">
              {[100, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setTradeAmount(amt)}
                  className={cn(
                    "flex-1 rounded-lg py-1.5 text-xs font-medium transition-colors",
                    tradeAmount === amt
                      ? "bg-primary/15 text-primary"
                      : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                  )}
                >
                  {amt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleTrade("long")}
              disabled={tradeAmount > balance}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-success/15 py-2.5 text-sm font-bold text-success transition-colors hover:bg-success/25 disabled:opacity-30"
            >
              <TrendingUp className="h-4 w-4" />
              做多
            </button>
            <button
              onClick={() => handleTrade("short")}
              disabled={tradeAmount > balance}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-destructive/15 py-2.5 text-sm font-bold text-destructive transition-colors hover:bg-destructive/25 disabled:opacity-30"
            >
              <TrendingDown className="h-4 w-4" />
              做空
            </button>
          </div>
        </>
      ) : (
        /* 持仓信息 */
        <div className="space-y-3">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] font-bold",
                    position.direction === "long"
                      ? "bg-success/15 text-success"
                      : "bg-destructive/15 text-destructive"
                  )}
                >
                  {position.direction === "long" ? "多" : "空"}
                </span>
                <span className="text-sm font-medium">{coin}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {position.size} USDT
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between">
              <div>
                <div className="text-[10px] text-muted-foreground">开仓价</div>
                <div className="text-xs font-medium">
                  ${position.entryPrice.toLocaleString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-muted-foreground">盈亏</div>
                <div
                  className={cn(
                    "text-sm font-bold",
                    pnl >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
                  <span className="ml-1 text-[10px]">
                    ({pnlPercent >= 0 ? "+" : ""}{pnlPercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleTrade(position.direction)}
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.08] hover:text-foreground"
          >
            平仓
          </button>
        </div>
      )}

      {/* 余额 */}
      <div className="mt-auto pt-3 border-t border-white/[0.06]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">模拟余额</span>
          <span className="font-medium">
            ${(balance + (position ? position.size + pnl : 0)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  );
}
