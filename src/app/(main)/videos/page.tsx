"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatNumber, timeAgo } from "@/lib/utils";
import { mockShortVideos, sourceLabel } from "@/data/mock-short-videos";
import {
  Heart,
  MessageCircle,
  Share2,
  Play,
  Pause,
  UserPlus,
  Film,
} from "lucide-react";

// 为每个视频生成一个视觉上不同的渐变背景
const gradients = [
  "from-gray-950 via-blue-950/40 to-gray-950",
  "from-gray-950 via-purple-950/40 to-gray-950",
  "from-gray-950 via-emerald-950/40 to-gray-950",
  "from-gray-950 via-orange-950/40 to-gray-950",
  "from-gray-950 via-cyan-950/40 to-gray-950",
  "from-gray-950 via-rose-950/40 to-gray-950",
  "from-gray-950 via-indigo-950/40 to-gray-950",
  "from-gray-950 via-amber-950/40 to-gray-950",
  "from-gray-950 via-teal-950/40 to-gray-950",
  "from-gray-950 via-pink-950/40 to-gray-950",
  "from-gray-950 via-sky-950/40 to-gray-950",
  "from-gray-950 via-violet-950/40 to-gray-950",
  "from-gray-950 via-lime-950/40 to-gray-950",
  "from-gray-950 via-fuchsia-950/40 to-gray-950",
  "from-gray-950 via-slate-800/30 to-gray-950",
];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function VideosPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  const videos = mockShortVideos;

  // IntersectionObserver 检测当前可见视频
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(idx)) {
              setCurrentIndex(idx);
              setProgress(0);
              setIsPlaying(true);
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 模拟播放进度
  useEffect(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    if (!isPlaying) return;

    const video = videos[currentIndex];
    if (!video) return;

    // 加速播放：每100ms更新，15秒内播完（duration / 150 = 每次进度增量）
    const tickMs = 100;
    const totalTicks = (15 * 1000) / tickMs; // 15秒播完
    const increment = 100 / totalTicks;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          // 自动滚到下一个
          const nextIndex = currentIndex + 1;
          if (nextIndex < videos.length) {
            const nextEl = itemRefs.current[nextIndex];
            if (nextEl) {
              nextEl.scrollIntoView({ behavior: "smooth" });
            }
          }
          return 100;
        }
        return next;
      });
    }, tickMs);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, currentIndex, videos]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-4rem)] overflow-y-auto snap-y snap-mandatory pb-20 md:pb-0"
      style={{ scrollbarWidth: "none" }}
    >
      {videos.map((video, index) => {
        const isCurrent = index === currentIndex;
        const isLiked = liked.has(video.id);
        const gradient = gradients[index % gradients.length];

        return (
          <div
            key={video.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            data-index={index}
            className="relative h-[calc(100vh-4rem)] w-full snap-start pb-20 md:pb-0"
          >
            {/* 视频背景 */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-b",
                gradient
              )}
              onClick={togglePlay}
            >
              {/* 中央视频标题（模拟视频内容） */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-12 opacity-20">
                <Film className="mb-4 h-16 w-16" />
                <p className="text-center text-lg font-bold">{video.title}</p>
              </div>

              {/* 播放/暂停指示器 */}
              {isCurrent && !isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
                    <Play className="ml-1 h-8 w-8 text-white" />
                  </div>
                </div>
              )}
            </div>

            {/* 右侧操作栏 */}
            <div className="absolute bottom-36 right-4 flex flex-col items-center gap-6 md:bottom-28">
              {/* KOL 头像（切片类视频） */}
              {video.kolId && (
                <Link
                  href={`/kol/${video.kolId}`}
                  className="relative mb-2"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary/60 to-secondary/60 text-sm font-bold text-white shadow-lg">
                    {video.kolAvatar}
                  </div>
                  <div className="absolute -bottom-1.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-white">
                    <UserPlus className="h-3 w-3" />
                  </div>
                </Link>
              )}

              {/* 点赞 */}
              <button
                className="flex flex-col items-center gap-1"
                onClick={() => toggleLike(video.id)}
              >
                <Heart
                  className={cn(
                    "h-7 w-7 drop-shadow-lg transition-all",
                    isLiked
                      ? "fill-red-500 text-red-500 scale-110"
                      : "text-white"
                  )}
                />
                <span className="text-xs font-medium text-white drop-shadow">
                  {formatNumber(video.likes + (isLiked ? 1 : 0))}
                </span>
              </button>

              {/* 评论 */}
              <button className="flex flex-col items-center gap-1">
                <MessageCircle className="h-7 w-7 text-white drop-shadow-lg" />
                <span className="text-xs font-medium text-white drop-shadow">
                  {formatNumber(video.comments)}
                </span>
              </button>

              {/* 分享 */}
              <button className="flex flex-col items-center gap-1">
                <Share2 className="h-7 w-7 text-white drop-shadow-lg" />
                <span className="text-xs font-medium text-white drop-shadow">
                  {formatNumber(video.shares)}
                </span>
              </button>
            </div>

            {/* 左下信息区 */}
            <div className="absolute bottom-24 left-4 right-20 md:bottom-16">
              {/* KOL 信息行 */}
              {video.kolName ? (
                <div className="mb-2 flex items-center gap-2.5">
                  <Link
                    href={`/kol/${video.kolId}`}
                    className="text-sm font-bold text-white drop-shadow hover:underline"
                  >
                    @{video.kolName}
                  </Link>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white/80 backdrop-blur-sm">
                    {sourceLabel[video.source]}
                  </span>
                </div>
              ) : (
                <div className="mb-2 flex items-center gap-2.5">
                  {video.importSource && (
                    <span className="text-sm font-bold text-white/90 drop-shadow">
                      {video.importSource}
                    </span>
                  )}
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white/80 backdrop-blur-sm">
                    {sourceLabel[video.source]}
                  </span>
                </div>
              )}

              {/* 标题 */}
              <p className="mb-2 line-clamp-2 text-sm font-medium leading-snug text-white drop-shadow">
                {video.title}
              </p>

              {/* 描述 */}
              <p className="mb-2 line-clamp-1 text-xs text-white/60">
                {video.description}
              </p>

              {/* 标签 */}
              <div className="flex flex-wrap gap-1.5">
                {video.coins.map((coin) => (
                  <span
                    key={coin}
                    className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-medium text-primary backdrop-blur-sm"
                  >
                    {coin}
                  </span>
                ))}
                {video.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] text-white/40"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 底部信息条 */}
            <div className="absolute bottom-16 left-4 right-4 flex items-center justify-between text-[10px] text-white/40 md:bottom-4">
              <span>{timeAgo(video.publishedAt)}</span>
              <span>{formatDuration(video.duration)}</span>
            </div>

            {/* 进度条 */}
            <div className="absolute bottom-14 left-0 right-0 h-0.5 bg-white/10 md:bottom-2">
              <div
                className="h-full bg-primary transition-all duration-100 ease-linear"
                style={{ width: isCurrent ? `${progress}%` : "0%" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
