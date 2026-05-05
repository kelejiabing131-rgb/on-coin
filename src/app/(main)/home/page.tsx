"use client";

import { useState } from "react";
import { StreamCard } from "@/components/stream/stream-card";
import { KOLCard } from "@/components/kol/kol-card";
import { mockStreams } from "@/data/mock-streams";
import { mockKOLs } from "@/data/mock-kols";
import { coins } from "@/data/mock-coins";
import { useUserStore } from "@/stores/user-store";
import { cn } from "@/lib/utils";
import { Radio, TrendingUp, Sparkles, ArrowRight, Search, X, Headphones, Users } from "lucide-react";
import Link from "next/link";
import { ConsensusMapSection } from "@/components/ai/consensus-map/consensus-map-section";
import { CognitiveExploreCard } from "@/components/home/cognitive-explore-card";
import { mockBlindSpots } from "@/data/mock-cognitive-explore";
import { mockVoiceRooms } from "@/data/mock-voice-rooms";
import { formatNumber } from "@/lib/utils";

export default function HomePage() {
  const { preferences } = useUserStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<"kols" | "streams">("kols");

  const hasActiveFilter = !!selectedCoin || !!searchQuery;

  const liveStreams = mockStreams.filter((s) => s.status === "live");
  const upcomingStreams = mockStreams.filter((s) => s.status === "upcoming");
  const recommendedKOLs = mockKOLs;

  const getKOL = (kolId: string) => mockKOLs.find((k) => k.id === kolId);

  const getMatchScore = (kol: typeof mockKOLs[0]) => {
    if (!preferences?.favoriteCoins) return 50;
    const overlap = kol.focusCoins.filter((c) => preferences.favoriteCoins.includes(c));
    return Math.min(95, 40 + overlap.length * 20);
  };

  // 筛选逻辑（从 explore 页迁移）
  const filteredKOLs = mockKOLs.filter((kol) => {
    if (selectedCoin && !kol.focusCoins.includes(selectedCoin)) return false;
    if (searchQuery && !kol.displayName.includes(searchQuery) && !kol.username.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const filteredStreams = mockStreams.filter((stream) => {
    if (selectedCoin && !stream.tags.includes(selectedCoin)) return false;
    if (searchQuery && !stream.title.includes(searchQuery)) return false;
    return true;
  });

  return (
    <div className="p-6 md:p-8">
      {/* Consensus Map */}
      <section id="consensus-map" className="mb-8">
        <ConsensusMapSection />
      </section>

      {/* Search + Coin Filter（从探索页合并） */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索 KOL 或直播..."
            className="h-10 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-10 text-sm placeholder:text-muted-foreground/50 focus:border-primary/30 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCoin(null)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
              selectedCoin === null
                ? "bg-primary/20 text-primary"
                : "bg-white/[0.04] text-muted-foreground hover:text-foreground"
            )}
          >
            全部
          </button>
          {coins.slice(0, 10).map((coin) => (
            <button
              key={coin.symbol}
              onClick={() => setSelectedCoin(selectedCoin === coin.symbol ? null : coin.symbol)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                selectedCoin === coin.symbol
                  ? "bg-primary/20 text-primary"
                  : "bg-white/[0.04] text-muted-foreground hover:text-foreground"
              )}
            >
              {coin.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* 筛选激活时：显示筛选结果 */}
      {hasActiveFilter ? (
        <>
          {/* Tabs */}
          <div className="mb-6 flex gap-1 rounded-xl bg-white/[0.03] p-1">
            {[
              { key: "kols" as const, label: "KOL" },
              { key: "streams" as const, label: "直播" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setFilterTab(t.key)}
                className={cn(
                  "flex-1 rounded-lg py-2 text-sm font-medium transition-all",
                  filterTab === t.key
                    ? "bg-white/[0.08] text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Filtered Content */}
          {filterTab === "kols" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredKOLs.map((kol) => (
                <KOLCard key={kol.id} kol={kol} matchScore={getMatchScore(kol)} />
              ))}
              {filteredKOLs.length === 0 && (
                <div className="col-span-full py-20 text-center text-sm text-muted-foreground">
                  没有找到匹配的 KOL
                </div>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} kol={getKOL(stream.kolId)} />
              ))}
              {filteredStreams.length === 0 && (
                <div className="col-span-full py-20 text-center text-sm text-muted-foreground">
                  没有找到匹配的直播
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {/* Welcome Banner */}
          {preferences && (
            <div className="mb-8 rounded-2xl border border-ai/10 bg-gradient-to-r from-ai/5 via-transparent to-secondary/5 p-6">
              <div className="flex items-center gap-2 text-sm text-ai">
                <Sparkles className="h-4 w-4" />
                AI 为你推荐
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                根据你的偏好（{preferences.favoriteCoins.join("、")}），我们为你精选了以下内容
              </p>
            </div>
          )}

          {/* Live Now Section */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                  <Radio className="h-4 w-4 text-destructive" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">正在直播</h2>
                  <p className="text-xs text-muted-foreground">{liveStreams.length} 场直播进行中</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} kol={getKOL(stream.kolId)} />
              ))}
            </div>
          </section>

          {/* 语音厅 */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10">
                  <Headphones className="h-4 w-4 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">语音厅</h2>
                  <p className="text-xs text-muted-foreground">轻松连麦，多人讨论</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mockVoiceRooms.map((room) => {
                const hostKol = mockKOLs.find((k) => k.id === room.hostKolId);
                const isLive = room.status === "live";
                return (
                  <Link key={room.id} href={`/voice-room/${room.id}`}>
                    <div className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.1] hover:bg-white/[0.04] hover:shadow-xl hover:shadow-black/20">
                      {/* 顶部渐变区 */}
                      <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-gradient-to-br from-purple-500/10 via-primary/5 to-secondary/10">
                        {/* 声波装饰（最底层） */}
                        <div className="absolute inset-0 z-0 flex items-center justify-center gap-1.5 opacity-10">
                          {[...Array(12)].map((_, i) => (
                            <div
                              key={i}
                              className="w-1 rounded-full bg-purple-400"
                              style={{
                                height: `${16 + Math.sin(i * 0.8) * 14}px`,
                              }}
                            />
                          ))}
                        </div>

                        {/* 状态标签（左上） */}
                        {isLive ? (
                          <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-lg bg-destructive/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-white live-indicator" />
                            LIVE
                          </div>
                        ) : (
                          <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                            即将开始
                            <span className="text-white/70">
                              {new Date(room.startedAt).toLocaleString("zh-CN", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        )}

                        {/* 在线人数（右上） */}
                        {isLive && (
                          <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm">
                            <Users className="h-3 w-3" />
                            {formatNumber(room.listenerCount)}
                          </div>
                        )}

                        {/* Host 头像（左下） */}
                        {hostKol && (
                          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400/40 to-orange-400/40 text-xs font-bold ring-2 ring-yellow-400/30">
                              {hostKol.displayName[0]}
                            </div>
                          </div>
                        )}

                        {/* 耳机图标（右下） */}
                        <div className="absolute bottom-3 right-3 z-10">
                          <Headphones className="h-5 w-5 text-purple-400/60" />
                        </div>
                      </div>

                      {/* 内容区 */}
                      <div className="p-4">
                        <h3 className="line-clamp-2 text-sm font-medium leading-snug">
                          {room.title}
                        </h3>
                        {hostKol && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">{hostKol.displayName}</span>
                            {hostKol.isVerified && (
                              <span className="text-[10px] text-primary">✓</span>
                            )}
                          </div>
                        )}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {room.topics.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className="rounded-full bg-purple-400/10 px-2 py-0.5 text-[10px] font-medium text-purple-300"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recommended KOLs */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">推荐 KOL</h2>
                  <p className="text-xs text-muted-foreground">AI 根据你的偏好推荐</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedKOLs.map((kol) => (
                <KOLCard key={kol.id} kol={kol} matchScore={getMatchScore(kol)} />
              ))}
            </div>
          </section>

          {/* 认知盲区发现 */}
          <section className="mb-10">
            <CognitiveExploreCard blindSpot={mockBlindSpots[0]} />
          </section>

          {/* Upcoming Streams */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
                  <TrendingUp className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">即将开始</h2>
                  <p className="text-xs text-muted-foreground">不要错过精彩内容</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} kol={getKOL(stream.kolId)} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
