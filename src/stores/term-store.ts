"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TermState {
  /** 用户已标记"了解"的术语 key 集合，跨直播间持久化 */
  knownTerms: string[];
  markKnown: (termKey: string) => void;
  isKnown: (termKey: string) => boolean;
  resetTerms: () => void;
}

export const useTermStore = create<TermState>()(
  persist(
    (set, get) => ({
      knownTerms: [],
      markKnown: (termKey) =>
        set((state) => ({
          knownTerms: state.knownTerms.includes(termKey)
            ? state.knownTerms
            : [...state.knownTerms, termKey],
        })),
      isKnown: (termKey) => get().knownTerms.includes(termKey),
      resetTerms: () => set({ knownTerms: [] }),
    }),
    {
      name: "oncoin-terms",
    }
  )
);
