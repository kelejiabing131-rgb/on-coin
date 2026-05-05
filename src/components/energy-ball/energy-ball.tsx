"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useEnergyBallStore } from "@/stores/energy-ball-store";
import { CollapsedBall } from "./collapsed-ball";
import { ExpandedPanel } from "./expanded-panel";
import { FloatingWindow } from "./floating-window";
import { AIChatWindow } from "./windows/ai-chat-window";
import { KLineChartWindow } from "./windows/kline-chart-window";
import { SandboxWindow } from "./windows/sandbox-window";
import { AISettingsWindow } from "./windows/ai-settings-window";

const windowTitles: Record<string, string> = {
  ai_chat: "AI 问答",
  kline: "K 线图",
  sandbox: "沙盒模拟",
  settings: "AI 设置",
};

export function EnergyBall() {
  const { isExpanded, activeWindow, setAnimState, setBadgeCount } =
    useEnergyBallStore();

  // 模拟状态变化：15s 后切换到 content_ready
  useEffect(() => {
    const timer = setTimeout(() => {
      const state = useEnergyBallStore.getState();
      if (state.animState === "breathing" && !state.activeWindow) {
        setAnimState("content_ready");
        setBadgeCount(1);
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Layer 1: 收起态浮球 */}
      {!isExpanded && <CollapsedBall />}

      {/* Layer 2: 展开面板 */}
      <AnimatePresence>
        {isExpanded && <ExpandedPanel />}
      </AnimatePresence>

      {/* Layer 3: 功能浮窗 */}
      <AnimatePresence>
        {activeWindow && (
          <FloatingWindow title={windowTitles[activeWindow]}>
            {activeWindow === "ai_chat" && <AIChatWindow />}
            {activeWindow === "kline" && <KLineChartWindow />}
            {activeWindow === "sandbox" && <SandboxWindow />}
            {activeWindow === "settings" && <AISettingsWindow />}
          </FloatingWindow>
        )}
      </AnimatePresence>
    </>
  );
}
