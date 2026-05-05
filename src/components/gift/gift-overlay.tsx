"use client";

import { useState, useEffect, useRef } from "react";
import type { GiftTier } from "@/types/gift";

export interface GiftOverlayEvent {
  id: string;
  giftId: string;
  giftIcon: string;
  giftName: string;
  giftPrice: number;
  giftColor: string;
  tier: GiftTier;
  senderName: string;
}

interface BannerItem extends GiftOverlayEvent {
  createdAt: number;
}

export function GiftOverlay({ event }: { event: GiftOverlayEvent | null }) {
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [mediumAnim, setMediumAnim] = useState<GiftOverlayEvent | null>(null);
  const [largeAnim, setLargeAnim] = useState<GiftOverlayEvent | null>(null);
  const lastIdRef = useRef("");

  // Process incoming events
  useEffect(() => {
    if (!event || event.id === lastIdRef.current) return;
    lastIdRef.current = event.id;

    // Add banner for all tiers
    const bannerItem: BannerItem = { ...event, createdAt: Date.now() };
    setBanners((prev) => [...prev.slice(-2), bannerItem]);

    if (event.tier === "medium") {
      setMediumAnim(event);
    }
    if (event.tier === "large") {
      setLargeAnim(event);
    }
  }, [event]);

  // Auto-remove banners after 3.5s
  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setBanners((prev) =>
        prev.filter((b) => Date.now() - b.createdAt < 3500)
      );
    }, 400);
    return () => clearInterval(timer);
  }, [banners.length]);

  // Auto-clear medium animation
  useEffect(() => {
    if (!mediumAnim) return;
    const timer = setTimeout(() => setMediumAnim(null), 2800);
    return () => clearTimeout(timer);
  }, [mediumAnim]);

  // Auto-clear large animation
  useEffect(() => {
    if (!largeAnim) return;
    const timer = setTimeout(() => setLargeAnim(null), 3800);
    return () => clearTimeout(timer);
  }, [largeAnim]);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
      {/* ─── 横幅：左下角堆叠，所有档位都显示 ─── */}
      <div className="absolute bottom-4 left-3 flex flex-col gap-1.5">
        {banners.map((b) => (
          <div
            key={b.id}
            className="gift-banner-slide flex items-center gap-2 rounded-lg bg-black/50 px-3 py-1.5 backdrop-blur-md"
            style={{ borderLeft: `2px solid ${b.giftColor}` }}
          >
            <span
              className="text-sm font-bold"
              style={{ color: b.giftColor }}
            >
              {b.giftIcon}
            </span>
            <span className="text-xs text-white/80">
              <span className="font-medium text-white">{b.senderName}</span>
              {" · "}
              <span style={{ color: b.giftColor }}>{b.giftName}</span>
            </span>
            <span className="text-[10px] text-white/40">
              {b.giftPrice}U
            </span>
          </div>
        ))}
      </div>

      {/* ─── 中型：钻石手 — 视频区中央浮起 ─── */}
      {mediumAnim && mediumAnim.giftId === "diamond-hands" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="gift-overlay-float flex flex-col items-center gap-2">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{
                background: `${mediumAnim.giftColor}20`,
                boxShadow: `0 0 40px ${mediumAnim.giftColor}30`,
              }}
            >
              <span className="text-3xl">💎🙌</span>
            </div>
            <div className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {mediumAnim.senderName} · Diamond Hands
            </div>
          </div>
        </div>
      )}

      {/* ─── 中型：鲸鱼 — 视频区横穿 ─── */}
      {mediumAnim && mediumAnim.giftId === "whale-alert" && (
        <div className="absolute inset-0 flex items-center overflow-hidden">
          <div className="gift-overlay-swim flex items-center gap-2">
            <span className="text-5xl">🐋</span>
            <div className="whitespace-nowrap rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              🚨 {mediumAnim.senderName} · Whale Alert
            </div>
          </div>
        </div>
      )}

      {/* ─── 大型：中本聪之光 — 视频区金色光晕 ─── */}
      {largeAnim && (
        <>
          {/* 金色边框发光 */}
          <div
            className="gift-overlay-golden absolute inset-0 rounded-2xl"
            style={{
              boxShadow: `inset 0 0 80px ${largeAnim.giftColor}15, 0 0 40px ${largeAnim.giftColor}10`,
              border: `1px solid ${largeAnim.giftColor}30`,
            }}
          />

          {/* 柔和金色叠加 */}
          <div className="gift-overlay-golden absolute inset-0 rounded-2xl bg-gradient-to-b from-yellow-400/[0.08] via-transparent to-yellow-400/[0.04]" />

          {/* 中心内容 */}
          <div className="gift-overlay-golden absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div
              className="animate-pulse text-5xl"
              style={{ color: largeAnim.giftColor }}
            >
              ✦
            </div>
            <div className="text-center">
              <div
                className="text-sm font-bold"
                style={{ color: largeAnim.giftColor }}
              >
                中本聪之光
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                {largeAnim.senderName} 送出了最高祝福
              </div>
            </div>
          </div>

          {/* 顶部/底部光带 */}
          <div className="gift-overlay-golden absolute left-0 right-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />
          <div className="gift-overlay-golden absolute bottom-0 left-0 right-0 h-px rounded-b-2xl bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />
        </>
      )}
    </div>
  );
}
