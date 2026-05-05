"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { QuizCard as QuizCardType } from "@/types";
import { Sparkles, MessageCircle, Check, X, HelpCircle } from "lucide-react";

interface QuizCardProps {
  quiz: QuizCardType;
  onAnswer: (answer: string) => void;
  onDismiss: () => void;
}

export function QuizCard({ quiz, onAnswer, onDismiss }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(quiz.userAnswer || null);
  const [showResult, setShowResult] = useState(!!quiz.result && quiz.result !== "pending");

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    onAnswer(answer);

    // If result is already available, show it after a delay
    if (quiz.result && quiz.result !== "pending") {
      setTimeout(() => setShowResult(true), 800);
    }
  };

  const resultConfig = {
    validated: {
      icon: Check,
      label: "观点已验证",
      color: "text-success",
      bg: "bg-success/10 border-success/20",
    },
    debunked: {
      icon: X,
      label: "观点未验证",
      color: "text-destructive",
      bg: "bg-destructive/10 border-destructive/20",
    },
    pending: {
      icon: HelpCircle,
      label: "等待验证",
      color: "text-muted-foreground",
      bg: "bg-muted/10 border-white/10",
    },
  };

  return (
    <div className="animate-slide-up rounded-2xl border border-ai/15 bg-card/95 p-5 shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ai/10">
          <Sparkles className="h-3.5 w-3.5 text-ai" />
        </div>
        <span className="text-xs font-medium text-ai">AI 答题卡</span>
        <button
          onClick={onDismiss}
          className="ml-auto text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* KOL Opinion */}
      <div className="mb-4 rounded-xl bg-white/[0.03] p-3">
        <div className="mb-1 flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <MessageCircle className="h-3 w-3" />
          KOL 观点
        </div>
        <p className="text-sm font-medium leading-snug">{quiz.kolOpinion}</p>
        <p className="mt-1 text-xs text-muted-foreground">{quiz.context}</p>
      </div>

      {/* Answer buttons or Result */}
      {!showResult ? (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">你怎么看？</p>
          <div className="flex gap-2">
            {quiz.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={cn(
                  "flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all",
                  selectedAnswer === option
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-white/[0.12] hover:text-foreground"
                )}
              >
                {option}
              </button>
            ))}
          </div>
          {selectedAnswer && quiz.result === "pending" && (
            <p className="text-center text-xs text-muted-foreground/60">
              已记录你的选择，结果验证后通知你
            </p>
          )}
        </div>
      ) : (
        <div>
          {quiz.result && quiz.result !== "pending" && (
            <div className={cn("rounded-xl border p-3", resultConfig[quiz.result].bg)}>
              <div className={cn("mb-1 flex items-center gap-1.5 text-sm font-medium", resultConfig[quiz.result].color)}>
                {(() => {
                  const Icon = resultConfig[quiz.result!].icon;
                  return <Icon className="h-4 w-4" />;
                })()}
                {resultConfig[quiz.result].label}
              </div>
              {quiz.aiAnalysis && (
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {quiz.aiAnalysis}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
