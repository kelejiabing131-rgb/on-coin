"use client";

import { useEffect, useState } from "react";
import type { GiftTier } from "@/types/gift";
import { giftMap } from "@/data/mock-gifts";

interface GiftAnimationProps {
  giftId: string;
  tier: GiftTier;
  senderName: string;
  onComplete: () => void;
}

export function GiftAnimation({
  giftId,
  tier,
  senderName,
  onComplete,
}: GiftAnimationProps) {
  const [visible, setVisible] = useState(true);
  const gift = giftMap[giftId];

  useEffect(() => {
    const duration = tier === "large" ? 3500 : 2500;
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [tier, onComplete]);

  if (!gift || !visible) return null;

  // ─── 中型：钻石手 — 从底部浮起 ───
  if (tier === "medium" && giftId === "diamond-hands") {
    return (
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
        <div className="gift-float-up flex flex-col items-center gap-2">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full text-4xl"
            style={{ background: `${gift.color}20` }}
          >
            💎🙌
          </div>
          <div className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            {senderName} 送出了 {gift.name}
          </div>
        </div>
      </div>
    );
  }

  // ─── 中型：鲸鱼 — 横穿屏幕 ───
  if (tier === "medium" && giftId === "whale-alert") {
    return (
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center overflow-hidden">
        <div className="gift-swim flex items-center gap-3">
          <span className="text-6xl">🐋</span>
          <div className="whitespace-nowrap rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            🚨 Whale Alert · {senderName} 送出了 {gift.name}
          </div>
        </div>
      </div>
    );
  }

  // ─── 大型：中本聪之光 — 全屏金光 ───
  if (tier === "large") {
    return (
      <div className="pointer-events-none fixed inset-0 z-50 gift-golden-flash">
        {/* 金色渐变背景 */}
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/20 via-amber-500/10 to-transparent" />

        {/* 放射光线 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-[400px] w-[400px] rounded-full bg-gradient-radial from-yellow-400/30 via-amber-400/10 to-transparent" />
        </div>

        {/* 中心内容 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="animate-pulse text-7xl font-bold" style={{ color: gift.color }}>
            ✦
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-yellow-400">
              中本聪之光
            </div>
            <div className="mt-1 text-sm text-yellow-400/70">
              {senderName} 送出了最高祝福
            </div>
          </div>
        </div>

        {/* 顶部金色光带 */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
      </div>
    );
  }

  return null;
}
