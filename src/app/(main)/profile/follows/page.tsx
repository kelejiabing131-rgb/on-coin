"use client";

import { useState } from "react";
import { mockKOLs } from "@/data/mock-kols";
import { followedKOLIds, followedUsers } from "@/data/mock-follows";
import { cn, formatNumber } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ArrowLeft,
  Radio,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

type Tab = "kol" | "user";

export default function FollowsPage() {
  const [tab, setTab] = useState<Tab>("kol");

  const followedKOLs = mockKOLs.filter((k) => followedKOLIds.includes(k.id));

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/profile"
          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-lg font-bold">我的关注</h1>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-xl bg-white/[0.03] p-1">
        {[
          { key: "kol" as const, label: "KOL", count: followedKOLs.length },
          { key: "user" as const, label: "用户", count: followedUsers.length },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex-1 rounded-lg py-2 text-sm font-medium transition-all",
              tab === t.key
                ? "bg-white/[0.08] text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
            <span className="ml-1.5 text-xs text-muted-foreground">{t.count}</span>
          </button>
        ))}
      </div>

      {/* KOL List */}
      {tab === "kol" && (
        <div className="space-y-3">
          {followedKOLs.map((kol) => (
            <Link key={kol.id} href={`/kol/${kol.id}`}>
              <GlassCard hover className="flex items-center gap-4 p-4">
                <div
                  className={cn(
                    "relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-lg font-bold",
                    kol.isLive && "ring-2 ring-success ring-offset-2 ring-offset-background"
                  )}
                >
                  {kol.displayName[0]}
                  {kol.isLive && (
                    <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-success">
                      <Radio className="h-2.5 w-2.5 text-white" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium">{kol.displayName}</span>
                    {kol.isVerified && <span className="text-xs text-primary">✓</span>}
                    {kol.isLive && (
                      <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] text-success">
                        直播中
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {kol.tradingStyle} · {formatNumber(kol.followers)} 粉丝
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span>准确率 {kol.accuracy}%</span>
                    <span>·</span>
                    <span>{kol.focusCoins.join(" / ")}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground/30" />
              </GlassCard>
            </Link>
          ))}
          {followedKOLs.length === 0 && (
            <div className="py-20 text-center text-sm text-muted-foreground">
              还没有关注任何 KOL
            </div>
          )}
        </div>
      )}

      {/* User List */}
      {tab === "user" && (
        <div className="space-y-3">
          {followedUsers.map((user) => (
            <GlassCard key={user.id} className="flex items-center gap-4 p-4">
              <div className="relative flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-lg font-bold">
                  {user.avatar}
                </div>
                {user.isOnline && (
                  <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-success" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{user.name}</span>
                  {user.isOnline && (
                    <span className="text-[10px] text-success">在线</span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{user.bio}</p>
                <p className="mt-1 text-[10px] text-muted-foreground/60">
                  来自: {user.metFrom}
                </p>
              </div>
              <Link
                href="/messages"
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-muted-foreground transition-colors hover:text-foreground"
              >
                <MessageCircle className="h-4 w-4" />
              </Link>
            </GlassCard>
          ))}
          {followedUsers.length === 0 && (
            <div className="py-20 text-center text-sm text-muted-foreground">
              还没有关注任何用户
            </div>
          )}
        </div>
      )}
    </div>
  );
}
