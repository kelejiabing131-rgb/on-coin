"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { mockSubtitles } from "@/data/mock-quiz";
import { AISubtitle } from "@/types";
import { Sparkles, X, ChevronDown } from "lucide-react";

interface AISubtitleBarProps {
  streamId: string;
  currentTime: number;
  visible: boolean;
}

export function AISubtitleBar({ streamId, currentTime, visible }: AISubtitleBarProps) {
  const [currentSubtitle, setCurrentSubtitle] = useState<AISubtitle | null>(null);
  const [displayText, setDisplayText] = useState("");
  const [dismissed, setDismissed] = useState(false);

  // Find subtitle matching current time
  useEffect(() => {
    const subtitle = mockSubtitles.find(
      (s) => s.streamId === streamId && Math.abs(s.timestamp - currentTime) < 15
    );
    if (subtitle && subtitle.id !== currentSubtitle?.id) {
      setCurrentSubtitle(subtitle);
      setDisplayText("");
      setDismissed(false);
    }
  }, [currentTime, streamId, currentSubtitle?.id]);

  // Typewriter effect
  useEffect(() => {
    if (!currentSubtitle || dismissed) return;
    const text = currentSubtitle.content;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [currentSubtitle, dismissed]);

  if (!visible || !currentSubtitle || dismissed) return null;

  const typeConfig = {
    jargon: { label: "术语解释", color: "text-blue-400" },
    context: { label: "背景信息", color: "text-primary" },
    sentiment: { label: "市场情绪", color: "text-yellow-400" },
    relevance: { label: "与你相关", color: "text-ai" },
    alert: { label: "关键提醒", color: "text-destructive" },
  };

  const config = typeConfig[currentSubtitle.type];

  return (
    <div className="animate-slide-up rounded-xl border border-ai/10 bg-card/80 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg bg-ai/10">
          <Sparkles className="h-3.5 w-3.5 text-ai" />
        </div>

        <div className="min-w-0 flex-1">
          <span className={cn("text-[10px] font-medium uppercase tracking-wider", config.color)}>
            {config.label}
          </span>
          <p className="mt-0.5 text-sm leading-relaxed text-foreground/80">
            {displayText}
            <span className="inline-block w-0.5 h-4 bg-ai/50 animate-pulse ml-0.5 align-middle" />
          </p>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
