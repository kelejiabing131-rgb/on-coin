"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEnergyBallStore } from "@/stores/energy-ball-store";
import { MessageSquare, TrendingUp, Gamepad2, Settings } from "lucide-react";
import type { EnergyBallFunction } from "@/types";

const functions: {
  id: EnergyBallFunction;
  label: string;
  icon: typeof MessageSquare;
  angle: number;
}[] = [
  { id: "ai_chat", label: "AI 问答", icon: MessageSquare, angle: -135 },
  { id: "kline", label: "K线", icon: TrendingUp, angle: -45 },
  { id: "sandbox", label: "沙盒", icon: Gamepad2, angle: 135 },
  { id: "settings", label: "设置", icon: Settings, angle: 45 },
];

const RADIUS = 70;

export function ExpandedPanel() {
  const { ballPosition, collapse, openWindow, setAnimState, setBadgeCount } =
    useEnergyBallStore();

  const ballCenterX = ballPosition.x + 24; // 球心（48/2）
  const ballCenterY = ballPosition.y + 24;

  // 面板 200px，加上功能球溢出约 240px，clamp 到视口内
  const panelSize = 240;
  const panelLeft = Math.max(16, Math.min(ballCenterX - panelSize / 2, window.innerWidth - panelSize - 16));
  const panelTop = Math.max(16, Math.min(ballCenterY - panelSize / 2, window.innerHeight - panelSize - 16));

  const handleOpenWindow = (fn: EnergyBallFunction) => {
    setAnimState("breathing");
    setBadgeCount(0);
    openWindow(fn);
  };

  return (
    <>
      {/* 点击外部关闭 */}
      <div className="fixed inset-0 z-[49]" onClick={collapse} />

      <motion.div
        className="fixed z-50"
        style={{ left: panelLeft, top: panelTop }}
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.2, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* 大圆背景 */}
        <div className="flex h-[200px] w-[200px] items-center justify-center rounded-full border border-white/[0.1] bg-card/90 backdrop-blur-2xl shadow-2xl">
          {/* 四个功能球 */}
          {functions.map(({ id, label, icon: Icon, angle }) => {
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * RADIUS;
            const y = Math.sin(rad) * RADIUS;

            return (
              <button
                key={id}
                onClick={() => handleOpenWindow(id)}
                className={cn(
                  "absolute flex flex-col items-center gap-1",
                  "group"
                )}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.06] transition-all group-hover:bg-white/[0.12] group-hover:border-white/[0.2] group-hover:scale-110">
                  <Icon className="h-5 w-5 text-ai" />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground group-hover:text-foreground">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}
