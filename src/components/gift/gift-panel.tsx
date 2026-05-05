"use client";

import { cn } from "@/lib/utils";
import { gifts } from "@/data/mock-gifts";
import type { Gift } from "@/types/gift";
import { X } from "lucide-react";

interface GiftPanelProps {
  onSendGift: (gift: Gift) => void;
  onClose: () => void;
}

export function GiftPanel({ onSendGift, onClose }: GiftPanelProps) {
  return (
    <div className="animate-slide-up rounded-t-2xl border-t border-white/[0.08] bg-card/95 backdrop-blur-xl">
      {/* 头部 */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-medium">支持 KOL</span>
        <button
          onClick={onClose}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] text-muted-foreground transition-colors hover:bg-white/[0.1] hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 礼物网格 */}
      <div className="grid grid-cols-3 gap-2 px-4 pb-4">
        {gifts.map((gift) => (
          <button
            key={gift.id}
            onClick={() => onSendGift(gift)}
            className={cn(
              "group flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition-all",
              "hover:border-white/[0.12] hover:bg-white/[0.05]",
              "active:scale-95"
            )}
          >
            {/* 图标 */}
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold transition-transform group-hover:scale-110"
              style={{
                background: `${gift.color}15`,
                color: gift.color,
              }}
            >
              {gift.icon}
            </div>

            {/* 名称 */}
            <span className="text-[11px] font-medium">{gift.name}</span>

            {/* 价格 */}
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{
                background: `${gift.color}15`,
                color: gift.color,
              }}
            >
              {gift.price} USDT
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
