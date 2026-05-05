"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDraggable } from "@/hooks/use-draggable";
import { useEnergyBallStore } from "@/stores/energy-ball-store";
import { X } from "lucide-react";

interface FloatingWindowProps {
  title: string;
  children: React.ReactNode;
}

export function FloatingWindow({ title, children }: FloatingWindowProps) {
  const { ballPosition, closeWindow } = useEnergyBallStore();
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  // 计算浮窗初始位置：从球位置偏移到屏幕中心方向
  useEffect(() => {
    const windowWidth = 320;
    const windowHeight = 420;
    // 尝试放在球的左边
    let x = ballPosition.x - windowWidth - 16;
    let y = ballPosition.y - windowHeight / 2 + 24;

    // 如果左边放不下，放在右边
    if (x < 16) {
      x = ballPosition.x + 64;
    }
    // 如果右边也放不下，居中
    if (x + windowWidth > window.innerWidth - 16) {
      x = (window.innerWidth - windowWidth) / 2;
    }
    // 垂直边界
    y = Math.max(16, Math.min(y, window.innerHeight - windowHeight - 16));

    setInitialPos({ x, y });
    setReady(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const { position, isDragged, handlers } = useDraggable({
    initialPosition: initialPos,
    elementSize: { width: 320, height: 420 },
    snapToEdge: false,
  });

  if (!ready) return null;

  return (
    <motion.div
      className="fixed z-50 select-none"
      style={{ left: position.x, top: position.y }}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.5, opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="flex h-[420px] w-80 flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-card/95 shadow-2xl backdrop-blur-2xl">
        {/* 标题栏（拖拽区域） */}
        <div
          className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 cursor-grab active:cursor-grabbing"
          {...handlers}
        >
          <h3 className="text-sm font-semibold">{title}</h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeWindow();
            }}
            className="rounded-lg p-1 text-muted-foreground/60 transition-colors hover:text-foreground hover:bg-white/[0.06]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
