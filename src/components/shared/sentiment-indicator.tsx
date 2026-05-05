"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface SentimentIndicatorProps {
  sentiment: "bullish" | "bearish" | "neutral";
  size?: "sm" | "md";
  showLabel?: boolean;
}

export function SentimentIndicator({
  sentiment,
  size = "sm",
  showLabel = true,
}: SentimentIndicatorProps) {
  const config = {
    bullish: {
      icon: TrendingUp,
      label: "看涨",
      color: "text-success",
      bg: "bg-success/10",
    },
    bearish: {
      icon: TrendingDown,
      label: "看跌",
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    neutral: {
      icon: Minus,
      label: "中性",
      color: "text-muted-foreground",
      bg: "bg-muted/10",
    },
  };

  const { icon: Icon, label, color, bg } = config[sentiment];
  const iconSize = size === "sm" ? "h-3 w-3" : "h-4 w-4";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        color,
        bg,
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
      )}
    >
      <Icon className={iconSize} />
      {showLabel && label}
    </span>
  );
}
