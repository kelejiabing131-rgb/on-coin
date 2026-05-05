"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, UserPreferences, CognitiveProfile } from "@/types";

interface UserState {
  user: User | null;
  preferences: UserPreferences | null;
  hasCompletedOnboarding: boolean;
  cognitiveProfile: CognitiveProfile | null;
  setUser: (user: User) => void;
  updatePreferences: (prefs: UserPreferences) => void;
  completeOnboarding: () => void;
  setCognitiveProfile: (profile: CognitiveProfile) => void;
  resetOnboarding: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: {
        id: "current-user",
        username: "CryptoTrader",
        email: "trader@oncoin.io",
        avatar: "",
        role: "viewer",
        createdAt: new Date().toISOString(),
      },
      preferences: null,
      hasCompletedOnboarding: false,
      cognitiveProfile: null,
      setUser: (user) => set({ user }),
      updatePreferences: (prefs) => set({ preferences: prefs }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setCognitiveProfile: (profile) => set({ cognitiveProfile: profile }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false, preferences: null }),
    }),
    {
      name: "oncoin-user",
    }
  )
);
