"use client";

import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  chatPanelOpen: boolean;
  danmakuEnabled: boolean;
  aiSubtitlesEnabled: boolean;
  toggleSidebar: () => void;
  toggleChatPanel: () => void;
  toggleDanmaku: () => void;
  toggleAISubtitles: () => void;
  setSidebarOpen: (open: boolean) => void;
  setChatPanelOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen: true,
  chatPanelOpen: true,
  danmakuEnabled: true,
  aiSubtitlesEnabled: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleChatPanel: () => set((s) => ({ chatPanelOpen: !s.chatPanelOpen })),
  toggleDanmaku: () => set((s) => ({ danmakuEnabled: !s.danmakuEnabled })),
  toggleAISubtitles: () => set((s) => ({ aiSubtitlesEnabled: !s.aiSubtitlesEnabled })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setChatPanelOpen: (open) => set({ chatPanelOpen: open }),
}));
