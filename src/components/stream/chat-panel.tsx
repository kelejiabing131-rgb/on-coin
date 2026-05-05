"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { ChatMessage } from "@/types";
import type { ChatPanelTab, TimelineBlock, CatchUpData } from "@/types/timeline";
import { mockChatMessages, generateRandomChat } from "@/data/mock-chat";
import { getTermByKey, streamTermSchedule } from "@/data/crypto-terms";
import { strategySchedule, mockStrategies } from "@/data/mock-strategy";
import { useTermStore } from "@/stores/term-store";
import { ChatPanelTabs } from "@/components/stream/chat-panel-tabs";
import { AlphaTimeline } from "@/components/ai/alpha-timeline";
import { CatchUpCard } from "@/components/ai/catch-up-card";
import { StrategyCatcherCard } from "@/components/ai/strategy-catcher-card";
import { mockSquadMessages, mockSquadMembers } from "@/data/mock-squad";
import type { SquadMessage } from "@/data/mock-squad";
import { GiftPanel } from "@/components/gift/gift-panel";
import { GiftAnimation } from "@/components/gift/gift-animation";
import { generateGiftMessage } from "@/data/mock-gifts";
import type { Gift, GiftTier } from "@/types/gift";
import type { GiftOverlayEvent } from "@/components/gift/gift-overlay";
import {
  Send,
  Smile,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Gift as GiftIcon,
} from "lucide-react";

interface ChatPanelProps {
  streamId: string;
  className?: string;
  showCatchUp?: boolean;
  catchUpData?: CatchUpData | null;
  onDismissCatchUp?: () => void;
  timelineBlocks?: TimelineBlock[];
  onSeekToTime?: (seconds: number) => void;
  onTriggerBacktest?: (strategyId: string) => void;
  inSquad?: boolean;
  onGiftEvent?: (event: GiftOverlayEvent) => void;
}

export function ChatPanel({
  streamId,
  className,
  showCatchUp = false,
  catchUpData = null,
  onDismissCatchUp,
  timelineBlocks = [],
  onSeekToTime,
  onTriggerBacktest,
  inSquad = false,
  onGiftEvent,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState<ChatPanelTab>("chat");
  const scrollRef = useRef<HTMLDivElement>(null);
  const firedTermsRef = useRef<Set<string>>(new Set());
  const firedStrategiesRef = useRef<Set<string>>(new Set());
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [activeGiftAnim, setActiveGiftAnim] = useState<{
    giftId: string;
    tier: GiftTier;
    senderName: string;
  } | null>(null);
  const onGiftEventRef = useRef(onGiftEvent);
  onGiftEventRef.current = onGiftEvent;

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Simulate incoming chat messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, generateRandomChat(streamId)]);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, [streamId]);

  // 模拟礼物消息
  useEffect(() => {
    const interval = setInterval(() => {
      const giftMsg = generateGiftMessage(streamId);
      setMessages((prev) => [...prev, giftMsg]);
      // 通知父组件（视频区叠加层）
      onGiftEventRef.current?.({
        id: giftMsg.id,
        giftId: giftMsg.giftId!,
        giftIcon: giftMsg.giftIcon!,
        giftName: giftMsg.giftName!,
        giftPrice: giftMsg.giftPrice!,
        giftColor: giftMsg.giftColor!,
        tier: giftMsg.giftTier!,
        senderName: giftMsg.username,
      });
    }, 12000 + Math.random() * 8000);
    return () => clearInterval(interval);
  }, [streamId]);

  // AI 术语检测：按时间表模拟 KOL 提到术语
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    streamTermSchedule.forEach(({ termKey, delayMs }) => {
      const timer = setTimeout(() => {
        // 防止重复触发，以及跳过用户已知术语
        if (firedTermsRef.current.has(termKey)) return;
        const knownTerms = useTermStore.getState().knownTerms;
        if (knownTerms.includes(termKey)) return;

        firedTermsRef.current.add(termKey);
        const term = getTermByKey(termKey);
        if (!term) return;

        const aiMsg: ChatMessage = {
          id: `ai-term-${termKey}-${Date.now()}`,
          streamId,
          userId: "ai-system",
          username: "OnCoin AI",
          avatar: "",
          content: "",
          type: "ai_term",
          timestamp: new Date().toISOString(),
          termKey: term.key,
          termLabel: term.label,
          termExplanation: term.explanation + "\n\n" + term.example,
          termStatus: "asking",
        };

        setMessages((prev) => [...prev, aiMsg]);
      }, delayMs);

      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [streamId]);

  // AI 策略检测：按时间表模拟 KOL 提到策略
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    strategySchedule.forEach(({ strategyId, delayMs }) => {
      const timer = setTimeout(() => {
        if (firedStrategiesRef.current.has(strategyId)) return;
        firedStrategiesRef.current.add(strategyId);

        const strategy = mockStrategies[strategyId];
        if (!strategy) return;

        const aiMsg: ChatMessage = {
          id: `ai-strategy-${strategyId}-${Date.now()}`,
          streamId,
          userId: "ai-system",
          username: "OnCoin AI",
          avatar: "",
          content: "",
          type: "ai_strategy",
          timestamp: new Date().toISOString(),
          strategyId: strategy.id,
          strategyLabel: strategy.label,
          strategyDescription: strategy.description,
          strategyCoin: strategy.suggestedCoin,
          strategyStatus: "detecting",
        };

        setMessages((prev) => [...prev, aiMsg]);
      }, delayMs);

      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [streamId]);

  // 更新策略卡片状态
  const handleStrategyStatusUpdate = useCallback(
    (msgId: string, status: ChatMessage["strategyStatus"]) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId ? { ...m, strategyStatus: status } : m
        )
      );
    },
    []
  );

  const handleTermResponse = useCallback(
    (msgId: string, termKey: string, knows: boolean) => {
      if (knows) {
        useTermStore.getState().markKnown(termKey);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msgId ? { ...m, termStatus: "known" as const } : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msgId ? { ...m, termStatus: "explained" as const } : m
          )
        );
      }
    },
    []
  );

  const handleSend = () => {
    if (!input.trim()) return;
    const msg: ChatMessage = {
      id: `msg-self-${Date.now()}`,
      streamId,
      userId: "current-user",
      username: "我",
      avatar: "",
      content: input.trim(),
      type: "text",
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
    setInput("");
  };

  const handleSendGift = useCallback((gift: Gift) => {
    const msgId = `gift-self-${Date.now()}`;
    const msg: ChatMessage = {
      id: msgId,
      streamId,
      userId: "current-user",
      username: "我",
      avatar: "",
      content: `支持了一枚 ${gift.icon} ${gift.name}`,
      type: "gift",
      timestamp: new Date().toISOString(),
      giftId: gift.id,
      giftName: gift.name,
      giftIcon: gift.icon,
      giftPrice: gift.price,
      giftColor: gift.color,
      giftTier: gift.tier,
    };
    setMessages((prev) => [...prev, msg]);
    setShowGiftPanel(false);

    // 通知父组件（视频区叠加层）
    if (onGiftEventRef.current) {
      onGiftEventRef.current({
        id: msgId,
        giftId: gift.id,
        giftIcon: gift.icon,
        giftName: gift.name,
        giftPrice: gift.price,
        giftColor: gift.color,
        tier: gift.tier,
        senderName: "我",
      });
    } else if (gift.tier === "medium" || gift.tier === "large") {
      // 没有外部处理时，使用内置动效（语音厅场景）
      setActiveGiftAnim({
        giftId: gift.id,
        tier: gift.tier,
        senderName: "我",
      });
    }
  }, [streamId]);

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02]",
        className
      )}
    >
      {/* Tab Header */}
      <ChatPanelTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        messageCount={messages.length}
        showSquad={inSquad}
        squadMemberCount={mockSquadMembers.length}
      />

      {/* Chat Tab */}
      {activeTab === "chat" && (
        <>
          {/* CatchUp Card */}
          {showCatchUp && catchUpData && onDismissCatchUp && (
            <CatchUpCard
              data={catchUpData}
              onViewTimeline={() => {
                setActiveTab("timeline");
                onDismissCatchUp();
              }}
              onDismiss={onDismissCatchUp}
            />
          )}

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3"
            style={{ maxHeight: "400px" }}
          >
            {messages.map((msg) => {
              if (msg.type === "ai_term") {
                return (
                  <AITermCard
                    key={msg.id}
                    msg={msg}
                    onResponse={handleTermResponse}
                  />
                );
              }
              if (msg.type === "ai_strategy") {
                return (
                  <StrategyCatcherCard
                    key={msg.id}
                    msg={msg}
                    onTriggerBacktest={onTriggerBacktest}
                    onUpdateStatus={handleStrategyStatusUpdate}
                  />
                );
              }
              if (msg.type === "gift") {
                return (
                  <div
                    key={msg.id}
                    className="my-1 rounded-lg px-2.5 py-1.5"
                    style={{
                      background: `${msg.giftColor}10`,
                      borderLeft: `2px solid ${msg.giftColor}40`,
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium" style={{ color: msg.giftColor }}>
                        {msg.giftIcon}
                      </span>
                      <span className="text-xs text-foreground/70">
                        <span className="font-medium">{msg.username}</span>
                        {" "}支持了{" "}
                        <span className="font-medium" style={{ color: msg.giftColor }}>
                          {msg.giftName}
                        </span>
                      </span>
                      <span className="ml-auto text-[10px] text-muted-foreground/50">
                        {msg.giftPrice} USDT
                      </span>
                    </div>
                  </div>
                );
              }
              return (
                <div key={msg.id} className="group px-1 py-1">
                  <div className="flex items-start gap-2">
                    <span
                      className={cn(
                        "flex-shrink-0 text-xs font-medium",
                        msg.userId === "current-user"
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                    >
                      {msg.username}
                    </span>
                    <span className="text-xs text-foreground/80">
                      {msg.content}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 礼物选择面板 */}
          {showGiftPanel && (
            <GiftPanel
              onSendGift={handleSendGift}
              onClose={() => setShowGiftPanel(false)}
            />
          )}

          {/* Input */}
          <div className="border-t border-white/[0.06] p-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowGiftPanel(!showGiftPanel)}
                className={cn(
                  "text-muted-foreground transition-colors hover:text-foreground",
                  showGiftPanel && "text-yellow-400"
                )}
              >
                <GiftIcon className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="发送消息..."
                className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/40 focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className={cn(
                  "rounded-lg p-2 transition-all",
                  input.trim()
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground/30"
                )}
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* 礼物动效 */}
      {activeGiftAnim && (
        <GiftAnimation
          giftId={activeGiftAnim.giftId}
          tier={activeGiftAnim.tier}
          senderName={activeGiftAnim.senderName}
          onComplete={() => setActiveGiftAnim(null)}
        />
      )}

      {/* Timeline Tab */}
      {activeTab === "timeline" && (
        <div className="flex-1 overflow-y-auto" style={{ maxHeight: "400px" }}>
          <AlphaTimeline blocks={timelineBlocks} onSeekToTime={onSeekToTime} />
        </div>
      )}

      {/* Squad Tab */}
      {activeTab === "squad" && inSquad && (
        <SquadChatPanel streamId={streamId} />
      )}
    </div>
  );
}

/* =============================================
   小队聊天面板
   ============================================= */
function SquadChatPanel({ streamId }: { streamId: string }) {
  const [squadInput, setSquadInput] = useState("");
  const squadScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    squadScrollRef.current?.scrollTo({ top: squadScrollRef.current.scrollHeight });
  }, []);

  return (
    <>
      {/* Squad Messages */}
      <div
        ref={squadScrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-3 py-3"
        style={{ maxHeight: "400px" }}
      >
        {mockSquadMessages.map((msg) => {
          const isBartender = msg.type === "ai_bartender";

          if (msg.isOwn) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[80%] rounded-xl rounded-br-sm bg-orange-400/20 px-3 py-2">
                  <p className="text-xs leading-relaxed">{msg.content}</p>
                  </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex gap-2">
              <div
                className={cn(
                  "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                  isBartender
                    ? "bg-orange-400/20 text-orange-400"
                    : "bg-gradient-to-br from-primary/30 to-secondary/30"
                )}
              >
                {msg.senderAvatar}
              </div>
              <div className="max-w-[80%]">
                <span className={cn(
                  "text-[10px] font-medium",
                  isBartender ? "text-orange-400" : "text-muted-foreground"
                )}>
                  {msg.senderName}
                </span>
                <div
                  className={cn(
                    "mt-0.5 rounded-xl rounded-tl-sm px-3 py-2",
                    isBartender
                      ? "border border-orange-400/20 bg-orange-400/[0.06]"
                      : "bg-white/[0.06]"
                  )}
                >
                  <p className="text-xs leading-relaxed">{msg.content}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Squad Input */}
      <div className="border-t border-white/[0.06] p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={squadInput}
            onChange={(e) => setSquadInput(e.target.value)}
            placeholder="和队友聊聊..."
            className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/40 focus:outline-none"
          />
          <button
            disabled={!squadInput.trim()}
            className={cn(
              "rounded-lg p-2 transition-all",
              squadInput.trim()
                ? "bg-orange-400 text-white"
                : "text-muted-foreground/30"
            )}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}

/* =============================================
   AI 术语卡片 — 聊天流中的醒目卡片（类似 YouTube 公告）
   ============================================= */
function AITermCard({
  msg,
  onResponse,
}: {
  msg: ChatMessage;
  onResponse: (msgId: string, termKey: string, knows: boolean) => void;
}) {
  const isAsking = msg.termStatus === "asking";
  const isKnown = msg.termStatus === "known";
  const isExplained = msg.termStatus === "explained";

  return (
    <div className="my-2.5">
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border transition-all duration-300",
          isAsking
            ? "border-ai/30 bg-ai/[0.08]"
            : isKnown
            ? "border-success/20 bg-success/[0.05]"
            : "border-ai/20 bg-ai/[0.06]"
        )}
      >
        {/* AI 标签条 — 醒目的顶部色条 */}
        <div
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider",
            isAsking
              ? "bg-ai/15 text-ai"
              : isKnown
              ? "bg-success/10 text-success"
              : "bg-ai/10 text-ai"
          )}
        >
          <Sparkles className="h-3 w-3" />
          {isAsking && "AI 翻译官 · KOL 提到了一个术语"}
          {isKnown && "AI 翻译官 · 已标记了解"}
          {isExplained && "AI 翻译官 · 术语解释"}
        </div>

        <div className="p-3">
          {/* 术语名称 */}
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 flex-shrink-0 text-ai" />
            <span className="text-sm font-bold">{msg.termLabel}</span>
          </div>

          {/* 状态：询问中 — 两个按钮 */}
          {isAsking && (
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                KOL 刚才提到了这个概念，你了解它的含义吗？
              </p>
              <div className="mt-2.5 flex gap-2">
                <button
                  onClick={() => onResponse(msg.id, msg.termKey!, true)}
                  className="flex-1 rounded-lg border border-white/[0.08] bg-white/[0.04] py-2 text-xs font-medium text-muted-foreground transition-all hover:bg-white/[0.08] hover:text-foreground"
                >
                  我了解 ✓
                </button>
                <button
                  onClick={() => onResponse(msg.id, msg.termKey!, false)}
                  className="flex-1 rounded-lg bg-ai/20 py-2 text-xs font-bold text-ai transition-all hover:bg-ai/30"
                >
                  帮我解释
                </button>
              </div>
            </div>
          )}

          {/* 状态：已了解 — 简短确认 */}
          {isKnown && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-success">
              <CheckCircle2 className="h-3.5 w-3.5" />
              已标记为了解，以后不会再询问此术语
            </div>
          )}

          {/* 状态：AI 解释 — 展开详细解释 */}
          {isExplained && msg.termExplanation && (
            <div className="mt-3">
              {msg.termExplanation.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className={cn(
                    "text-xs leading-relaxed",
                    i === 0
                      ? "text-foreground/90"
                      : "mt-2 rounded-lg bg-white/[0.05] p-2.5 text-muted-foreground/80 italic"
                  )}
                >
                  {para}
                </p>
              ))}
              <button
                onClick={() => onResponse(msg.id, msg.termKey!, true)}
                className="mt-2.5 flex items-center gap-1 text-[10px] font-medium text-success/80 transition-colors hover:text-success"
              >
                <CheckCircle2 className="h-3 w-3" />
                我懂了，以后不再提醒
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
