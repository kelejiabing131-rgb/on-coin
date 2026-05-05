"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Play, Pause, Volume2, VolumeX, Maximize, Settings } from "lucide-react";

interface VideoPlayerProps {
  streamUrl?: string;
  isLive?: boolean;
  onTimeUpdate?: (time: number) => void;
  seekTo?: number | null;
  className?: string;
}

export function VideoPlayer({ isLive = true, onTimeUpdate, seekTo = null, className }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();

  // 外部跳转：当 seekTo 变化时，跳转到指定时间
  useEffect(() => {
    if (seekTo !== null) {
      setCurrentTime(seekTo);
      onTimeUpdate?.(seekTo);
    }
  }, [seekTo, onTimeUpdate]);

  // Simulate time progression for demo
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((t) => {
          const newTime = t + 1;
          onTimeUpdate?.(newTime);
          return newTime;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, onTimeUpdate]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return h > 0
      ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
      : `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={cn("relative aspect-video overflow-hidden rounded-2xl bg-black", className)}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Video placeholder with animated gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-black to-secondary/5" />

        {/* Animated chart-like visualization as placeholder */}
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 800 450">
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(192, 91%, 56%)" />
              <stop offset="100%" stopColor="hsl(270, 60%, 60%)" />
            </linearGradient>
          </defs>
          <path
            d="M 0 300 Q 100 280 150 250 T 300 200 T 450 280 T 600 150 T 750 200 L 800 180"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            opacity="0.5"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="M 0 300 Q 100 280 150 250 T 300 200 T 450 280 T 600 150 T 750 200 L 800 180;M 0 280 Q 100 300 150 220 T 300 260 T 450 200 T 600 180 T 750 230 L 800 200;M 0 300 Q 100 280 150 250 T 300 200 T 450 280 T 600 150 T 750 200 L 800 180"
            />
          </path>
          <text x="400" y="225" textAnchor="middle" fill="white" opacity="0.3" fontSize="14" fontFamily="monospace">
            BTC/USDT · LIVE
          </text>
        </svg>

        {/* Center play/live indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isLive && isPlaying && (
            <div className="flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm text-white/60 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-destructive live-indicator" />
              直播中
            </div>
          )}
        </div>
      </div>

      {/* Controls overlay */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-12 transition-opacity duration-200",
          showControls ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Progress bar (for demo) */}
        <div className="mb-3 h-0.5 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${Math.min((currentTime / 3600) * 100, 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white/90 transition-colors hover:text-white"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white/90 transition-colors hover:text-white"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <span className="font-mono text-xs text-white/60">{formatTime(currentTime)}</span>
            {isLive && (
              <span className="flex items-center gap-1 rounded bg-destructive/80 px-1.5 py-0.5 text-[10px] font-medium text-white">
                LIVE
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button className="text-white/90 transition-colors hover:text-white">
              <Settings className="h-4 w-4" />
            </button>
            <button className="text-white/90 transition-colors hover:text-white">
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
