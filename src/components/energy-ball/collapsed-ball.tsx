"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useDraggable } from "@/hooks/use-draggable";
import { useEnergyBallStore } from "@/stores/energy-ball-store";
import { Sparkles } from "lucide-react";

export function CollapsedBall() {
  const { animState, badgeCount, ballPosition, setBallPosition, expand } =
    useEnergyBallStore();

  const { position, setPosition, isDragged, handlers } = useDraggable({
    initialPosition: ballPosition,
    elementSize: { width: 48, height: 48 },
    snapToEdge: true,
    snapMargin: 12,
    onPositionChange: setBallPosition,
  });

  // 初始化位置（mount 时）
  useEffect(() => {
    if (ballPosition.x === -1) {
      const initPos = {
        x: window.innerWidth - 60,
        y: window.innerHeight * 0.6,
      };
      setPosition(initPos);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleClick = () => {
    if (isDragged.current) {
      isDragged.current = false;
      return;
    }
    expand();
  };

  return (
    <div
      className="fixed z-50 select-none touch-none"
      style={{ left: position.x, top: position.y }}
      {...handlers}
    >
      <button
        onClick={handleClick}
        className={cn(
          "relative flex h-12 w-12 items-center justify-center rounded-full",
          "backdrop-blur-xl border border-white/[0.15] shadow-lg",
          "cursor-grab active:cursor-grabbing transition-colors",
          animState === "breathing" && "bg-ai/30 energy-breathe",
          animState === "content_ready" && "bg-emerald-500/30 energy-content-ready",
          animState === "quiz_ready" && "bg-yellow-500/30 energy-quiz-ready"
        )}
      >
        <Sparkles
          className={cn(
            "h-5 w-5",
            animState === "breathing" && "text-ai",
            animState === "content_ready" && "text-emerald-400",
            animState === "quiz_ready" && "text-yellow-400"
          )}
        />

        {/* 角标 */}
        {badgeCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white px-1">
            {badgeCount}
          </span>
        )}
      </button>
    </div>
  );
}
