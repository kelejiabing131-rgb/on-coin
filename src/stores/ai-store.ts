"use client";

import { create } from "zustand";
import { AISubtitle, QuizCard, HeuristicPrompt, KOLIntro } from "@/types";

interface AIState {
  currentSubtitle: AISubtitle | null;
  subtitleHistory: AISubtitle[];
  isSubtitleVisible: boolean;
  activeQuiz: QuizCard | null;
  quizHistory: QuizCard[];
  currentPrompt: HeuristicPrompt | null;
  kolIntros: Record<string, KOLIntro>;
  setSubtitle: (subtitle: AISubtitle) => void;
  clearSubtitle: () => void;
  showQuiz: (quiz: QuizCard) => void;
  answerQuiz: (quizId: string, answer: string) => void;
  dismissQuiz: () => void;
  setHeuristicPrompt: (prompt: HeuristicPrompt | null) => void;
  cacheKOLIntro: (kolId: string, intro: KOLIntro) => void;
  toggleSubtitleVisibility: () => void;
}

export const useAIStore = create<AIState>()((set) => ({
  currentSubtitle: null,
  subtitleHistory: [],
  isSubtitleVisible: true,
  activeQuiz: null,
  quizHistory: [],
  currentPrompt: null,
  kolIntros: {},

  setSubtitle: (subtitle) =>
    set((s) => ({
      currentSubtitle: subtitle,
      subtitleHistory: [...s.subtitleHistory, subtitle],
    })),

  clearSubtitle: () => set({ currentSubtitle: null }),

  showQuiz: (quiz) => set({ activeQuiz: quiz }),

  answerQuiz: (quizId, answer) =>
    set((s) => ({
      activeQuiz: s.activeQuiz?.id === quizId ? { ...s.activeQuiz, userAnswer: answer } : s.activeQuiz,
      quizHistory: s.quizHistory.map((q) => (q.id === quizId ? { ...q, userAnswer: answer } : q)),
    })),

  dismissQuiz: () =>
    set((s) => ({
      activeQuiz: null,
      quizHistory: s.activeQuiz ? [...s.quizHistory, s.activeQuiz] : s.quizHistory,
    })),

  setHeuristicPrompt: (prompt) => set({ currentPrompt: prompt }),

  cacheKOLIntro: (kolId, intro) =>
    set((s) => ({
      kolIntros: { ...s.kolIntros, [kolId]: intro },
    })),

  toggleSubtitleVisibility: () => set((s) => ({ isSubtitleVisible: !s.isSubtitleVisible })),
}));
