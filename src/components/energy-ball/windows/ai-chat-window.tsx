"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { contextualQuestions, mockAIResponses } from "@/data/mock-energy-ball";
import { Send, Sparkles } from "lucide-react";
import type { AIQAMessage } from "@/types";

function getContextKey(pathname: string): string {
  if (pathname.startsWith("/activities")) return "activities";
  if (pathname.startsWith("/markets/")) return "markets/detail";
  if (pathname.startsWith("/markets")) return "markets";
  if (pathname.startsWith("/live")) return "live";
  if (pathname.startsWith("/voice-room")) return "voice-room";
  if (pathname.startsWith("/kol")) return "kol";
  if (pathname.startsWith("/news")) return "news";
  if (pathname.startsWith("/videos")) return "videos";
  if (pathname.startsWith("/messages")) return "messages";
  if (pathname.startsWith("/profile")) return "profile";
  return "home";
}

export function AIChatWindow() {
  const pathname = usePathname();
  const [messages, setMessages] = useState<AIQAMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = useMemo(() => {
    const key = getContextKey(pathname);
    return contextualQuestions[key] || contextualQuestions.home;
  }, [pathname]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = (question: string) => {
    if (!question.trim() || isLoading) return;

    const userMsg: AIQAMessage = {
      id: `qa-${Date.now()}`,
      role: "user",
      content: question.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setFollowUps([]);

    // 模拟 AI 回答延迟
    setTimeout(() => {
      const response =
        mockAIResponses[question.trim()] || mockAIResponses.default;

      const aiMsg: AIQAMessage = {
        id: `qa-${Date.now()}-ai`,
        role: "ai",
        content: response.answer,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setFollowUps(response.followUps);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="flex h-full flex-col">
      {/* 推荐问题 */}
      {messages.length === 0 && (
        <div className="space-y-2 border-b border-white/[0.06] p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-ai">
            <Sparkles className="h-3 w-3" />
            AI 推荐问题
          </div>
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="block w-full rounded-lg bg-white/[0.04] px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:bg-white/[0.08] hover:text-foreground"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* 对话区域 */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex",
              msg.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed",
                msg.role === "user"
                  ? "bg-primary/20 text-foreground"
                  : "border border-ai/10 bg-ai/5 text-muted-foreground"
              )}
            >
              {msg.role === "ai" && (
                <div className="mb-1 flex items-center gap-1 text-[10px] font-medium text-ai">
                  <Sparkles className="h-2.5 w-2.5" />
                  AI
                </div>
              )}
              {msg.content}
            </div>
          </div>
        ))}

        {/* 加载中 */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-xl border border-ai/10 bg-ai/5 px-3 py-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ai" />
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ai [animation-delay:0.2s]" />
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ai [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}

        {/* 追问建议 */}
        {followUps.length > 0 && !isLoading && (
          <div className="space-y-1.5">
            <p className="text-[10px] text-muted-foreground/60">追问建议</p>
            {followUps.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="block w-full rounded-lg bg-white/[0.03] px-3 py-1.5 text-left text-[11px] text-ai/80 transition-colors hover:bg-white/[0.06]"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 输入框 */}
      <div className="border-t border-white/[0.06] p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
            placeholder="输入你的问题..."
            className="flex-1 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/40 outline-none focus:bg-white/[0.06]"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isLoading}
            className="rounded-lg bg-ai/20 px-3 py-2 text-ai transition-colors hover:bg-ai/30 disabled:opacity-30"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
