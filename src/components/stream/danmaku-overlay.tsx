"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { DanmakuMessage } from "@/types";

interface DanmakuOverlayProps {
  enabled: boolean;
  className?: string;
}

interface ActiveDanmaku extends DanmakuMessage {
  x: number;
  lane: number;
  speed: number;
}

const sampleMessages = [
  { text: "BTC 冲冲冲！", type: "user" as const },
  { text: "老师说的对", type: "user" as const },
  { text: "学到了 📝", type: "user" as const },
  { text: "这个分析太到位了", type: "user" as const },
  { text: "⚡ BTC RSI 已达 72，接近超买区域", type: "ai" as const },
  { text: "现货党报到", type: "user" as const },
  { text: "合约已开多 🚀", type: "user" as const },
  { text: "📊 当前多空比 1.8:1，多头占优", type: "ai" as const },
  { text: "这个支撑位很关键", type: "user" as const },
  { text: "感谢老师", type: "user" as const },
  { text: "🔔 大额转账：500 BTC 从交易所转出", type: "ai" as const },
  { text: "量能放大了", type: "user" as const },
];

const LANES = 6;

export function DanmakuOverlay({ enabled, className }: DanmakuOverlayProps) {
  const [danmakus, setDanmakus] = useState<ActiveDanmaku[]>([]);

  const addDanmaku = useCallback(() => {
    const msg = sampleMessages[Math.floor(Math.random() * sampleMessages.length)];
    const newDanmaku: ActiveDanmaku = {
      id: `d-${Date.now()}-${Math.random()}`,
      text: msg.text,
      type: msg.type,
      timestamp: Date.now(),
      x: 110,
      lane: Math.floor(Math.random() * LANES),
      speed: 0.8 + Math.random() * 0.6,
    };
    setDanmakus((prev) => [...prev.slice(-30), newDanmaku]);
  }, []);

  // Generate danmakus periodically
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(addDanmaku, 2000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, [enabled, addDanmaku]);

  // Animate
  useEffect(() => {
    if (!enabled) return;
    const frame = setInterval(() => {
      setDanmakus((prev) =>
        prev
          .map((d) => ({ ...d, x: d.x - d.speed }))
          .filter((d) => d.x > -100)
      );
    }, 50);
    return () => clearInterval(frame);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {danmakus.map((d) => (
        <div
          key={d.id}
          className={cn(
            "absolute whitespace-nowrap text-sm font-medium",
            d.type === "ai"
              ? "rounded-full bg-ai/10 px-2 py-0.5 text-ai backdrop-blur-sm"
              : "text-white/70 drop-shadow-md"
          )}
          style={{
            left: `${d.x}%`,
            top: `${(d.lane / LANES) * 70 + 8}%`,
            transition: "none",
          }}
        >
          {d.text}
        </div>
      ))}
    </div>
  );
}
