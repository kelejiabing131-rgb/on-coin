"use client";

import { create } from "zustand";
import type { BallAnimState, EnergyBallFunction, DragPosition } from "@/types";

interface EnergyBallState {
  // Layer 状态
  isExpanded: boolean;
  activeWindow: EnergyBallFunction | null;

  // 动画状态
  animState: BallAnimState;
  badgeCount: number;

  // 球位置
  ballPosition: DragPosition;

  // AI 设置
  termExplainEnabled: boolean;
  quizAlertEnabled: boolean;
  watchedCoins: string[];

  // Actions
  expand: () => void;
  collapse: () => void;
  openWindow: (fn: EnergyBallFunction) => void;
  closeWindow: () => void;
  setAnimState: (state: BallAnimState) => void;
  setBadgeCount: (count: number) => void;
  setBallPosition: (pos: DragPosition) => void;
  toggleTermExplain: () => void;
  toggleQuizAlert: () => void;
  setWatchedCoins: (coins: string[]) => void;
}

export const useEnergyBallStore = create<EnergyBallState>()((set) => ({
  isExpanded: false,
  activeWindow: null,
  animState: "breathing",
  badgeCount: 0,
  ballPosition: { x: -1, y: -1 }, // -1 表示未初始化，由组件在 mount 时设置

  termExplainEnabled: true,
  quizAlertEnabled: true,
  watchedCoins: ["BTC", "ETH", "SOL"],

  expand: () => set({ isExpanded: true }),
  collapse: () => set({ isExpanded: false }),
  openWindow: (fn) => set({ activeWindow: fn, isExpanded: false }),
  closeWindow: () => set({ activeWindow: null }),
  setAnimState: (state) => set({ animState: state }),
  setBadgeCount: (count) => set({ badgeCount: count }),
  setBallPosition: (pos) => set({ ballPosition: pos }),
  toggleTermExplain: () => set((s) => ({ termExplainEnabled: !s.termExplainEnabled })),
  toggleQuizAlert: () => set((s) => ({ quizAlertEnabled: !s.quizAlertEnabled })),
  setWatchedCoins: (coins) => set({ watchedCoins: coins }),
}));
