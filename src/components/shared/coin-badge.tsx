"use client";

import { cn } from "@/lib/utils";
import { coinMap } from "@/data/mock-coins";

interface CoinBadgeProps {
  symbol: string;
  size?: "sm" | "md";
  showName?: boolean;
  className?: string;
}

export function CoinBadge({ symbol, size = "sm", showName = false, className }: CoinBadgeProps) {
  const coin = coinMap[symbol];
  const color = coin?.color || "#888";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        className
      )}
      style={{
        borderColor: `${color}30`,
        backgroundColor: `${color}10`,
        color: color,
      }}
    >
      <span
        className="inline-block rounded-full"
        style={{
          width: size === "sm" ? 6 : 8,
          height: size === "sm" ? 6 : 8,
          backgroundColor: color,
        }}
      />
      {symbol}
      {showName && coin && <span className="opacity-60">{coin.name}</span>}
    </span>
  );
}
