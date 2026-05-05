"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { cn, formatNumber } from "@/lib/utils";
import { mockStreams } from "@/data/mock-streams";
import { mockKOLs } from "@/data/mock-kols";
import { mockQuizCards, streamQuizCards, quizSchedule, MAX_QUIZ_PER_SESSION } from "@/data/mock-quiz";
import { mockTimelineBlocks, mockCatchUpData } from "@/data/mock-timeline";
import { mockTrustData } from "@/data/mock-trust-hub";
import { mockBacktestResults } from "@/data/mock-strategy";
import { ProofOfTradeBadge } from "@/components/ai/trust-hub/proof-of-trade-badge";
import { SeasonalScorecard } from "@/components/ai/trust-hub/seasonal-scorecard";
import { BacktestResultCard } from "@/components/ai/backtest-result-card";
import { VideoPlayer } from "@/components/stream/video-player";
import { ChatPanel } from "@/components/stream/chat-panel";
import { DanmakuOverlay } from "@/components/stream/danmaku-overlay";
import { AISubtitleBar } from "@/components/ai/ai-subtitle-bar";
import { QuizCard } from "@/components/ai/quiz-card";
import { CoinBadge } from "@/components/shared/coin-badge";
import { useUIStore } from "@/stores/ui-store";
import { SessionGainsPanel } from "@/components/stream/session-gains-panel";
import { StreamEndSummary } from "@/components/stream/stream-end-summary";
import { SquadInviteCard } from "@/components/stream/squad-invite-card";
import { SquadDissolveCard } from "@/components/stream/squad-dissolve-card";
import { GiftOverlay } from "@/components/gift/gift-overlay";
import type { GiftOverlayEvent } from "@/components/gift/gift-overlay";
import type { BacktestResult } from "@/types/strategy";
import {
  Eye,
  Heart,
  Share2,
  MessageSquare,
  Sparkles,
  Radio,
  ChevronRight,
} from "lucide-react";

export default function LiveStreamPage() {
  const params = useParams();
  const streamId = params.streamId as string;
  const stream = mockStreams.find((s) => s.id === streamId) || mockStreams[0];
  const kol = mockKOLs.find((k) => k.id === stream.kolId);
  const kolTrust = kol ? mockTrustData[kol.id] : undefined;
  const { danmakuEnabled, aiSubtitlesEnabled, chatPanelOpen, toggleDanmaku, toggleAISubtitles, toggleChatPanel } = useUIStore();

  const [currentTime, setCurrentTime] = useState(0);
  const [activeQuiz, setActiveQuiz] = useState<import("@/types").QuizCard | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizQueue, setQuizQueue] = useState<import("@/types").QuizCard[]>([]);
  const [answeredQuizzes, setAnsweredQuizzes] = useState<import("@/types").QuizCard[]>([]);
  const firedQuizzesRef = useRef<Set<string>>(new Set());
  const [isFollowing, setIsFollowing] = useState(false);
  const [showEndSummary, setShowEndSummary] = useState(false);
  const [showCatchUp, setShowCatchUp] = useState(false);
  const [seekTarget, setSeekTarget] = useState<number | null>(null);
  const [showBacktest, setShowBacktest] = useState(false);
  const [activeBacktest, setActiveBacktest] = useState<BacktestResult | null>(null);
  const backtestRef = useRef<HTMLDivElement>(null);
  const [showSquadInvite, setShowSquadInvite] = useState(false);
  const [inSquad, setInSquad] = useState(false);
  const [showSquadDissolve, setShowSquadDissolve] = useState(false);
  const [latestGiftEvent, setLatestGiftEvent] = useState<GiftOverlayEvent | null>(null);

  // 小队邀请卡：进入直播 6 秒后弹出（仅直播中 + 未加入小队时）
  useEffect(() => {
    if (stream.status !== "live" || inSquad) return;
    const timer = setTimeout(() => setShowSquadInvite(true), 6000);
    return () => clearTimeout(timer);
  }, [stream.status, inSquad]);

  // 追赶卡触发逻辑：直播已开始 15+ 分钟时，延迟 2 秒显示
  useEffect(() => {
    if (stream.status !== "live") return;
    const streamStartMinutes = 30; // 模拟直播已进行 30 分钟
    if (streamStartMinutes >= 15) {
      const timer = setTimeout(() => setShowCatchUp(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [stream.status]);

  // 答题卡队列处理：当前无显示的答题卡时，从队列取下一题
  useEffect(() => {
    if (!showQuiz && quizQueue.length > 0) {
      const [next, ...rest] = quizQueue;
      setActiveQuiz(next);
      setShowQuiz(true);
      setQuizQueue(rest);
    }
  }, [showQuiz, quizQueue]);

  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
    // 按时间表触发答题卡（最多 MAX_QUIZ_PER_SESSION 次）
    quizSchedule.forEach(({ quizId, triggerTime }) => {
      if (
        time >= triggerTime &&
        !firedQuizzesRef.current.has(quizId) &&
        firedQuizzesRef.current.size < MAX_QUIZ_PER_SESSION
      ) {
        firedQuizzesRef.current.add(quizId);
        const quiz = streamQuizCards.find((q) => q.id === quizId);
        if (quiz) {
          setQuizQueue((prev) => [...prev, quiz]);
        }
      }
    });
  }, []);

  // 时间轴跳转：每次用 Date.now() 保证重复点击同一时间也能触发
  const handleSeekToTime = useCallback((seconds: number) => {
    setSeekTarget(seconds);
  }, []);

  // 策略回测回调：1.5 秒模拟加载后展示结果 + 滚动到卡片
  const handleTriggerBacktest = useCallback((strategyId: string) => {
    const result = mockBacktestResults[strategyId];
    if (!result) return;
    setTimeout(() => {
      setActiveBacktest(result);
      setShowBacktest(true);
      // 等 DOM 更新后滚动到回测结果卡片
      requestAnimationFrame(() => {
        backtestRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }, 1500);
  }, []);

  const handleGiftEvent = useCallback((event: GiftOverlayEvent) => {
    setLatestGiftEvent(event);
  }, []);

  return (
    <div className="p-4 md:p-6">
      <div className="flex gap-4">
        {/* Main Content */}
        <div className="min-w-0 flex-1">
          {/* Video Player with Danmaku + Gift Overlay */}
          <div className="relative">
            <VideoPlayer
              isLive={stream.status === "live"}
              onTimeUpdate={handleTimeUpdate}
              seekTo={seekTarget}
            />
            <DanmakuOverlay enabled={danmakuEnabled} />
            <GiftOverlay event={latestGiftEvent} />
          </div>

          {/* AI Subtitle Bar */}
          <div className="mt-3">
            <AISubtitleBar
              streamId={streamId}
              currentTime={currentTime}
              visible={aiSubtitlesEnabled}
            />
          </div>

          {/* Stream Info */}
          <div className="mt-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h1 className="text-lg font-semibold leading-tight">{stream.title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  {stream.status === "live" && (
                    <span className="flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      {formatNumber(stream.viewerCount)} 观看
                    </span>
                  )}
                  <div className="flex gap-1.5">
                    {stream.tags.map((tag) => (
                      <CoinBadge key={tag} symbol={tag} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all",
                    isFollowing
                      ? "border border-white/[0.1] bg-white/[0.04] text-muted-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  <Heart className={cn("h-4 w-4", isFollowing && "fill-current text-destructive")} />
                  {isFollowing ? "已关注" : "关注"}
                </button>
                <button className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-2 text-muted-foreground transition-colors hover:text-foreground">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* KOL Info Bar */}
            {kol && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-sm font-bold",
                    kol.isLive && "ring-2 ring-success ring-offset-1 ring-offset-background"
                  )}>
                    {kol.displayName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium">{kol.displayName}</span>
                      {kol.isVerified && <span className="text-xs text-primary">✓</span>}
                      {kol.isLive && (
                        <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] text-destructive">
                          <Radio className="h-2 w-2" />
                          直播中
                        </span>
                      )}
                      {kolTrust && <ProofOfTradeBadge trustData={kolTrust} />}
                    </div>
                    <div className="text-xs text-muted-foreground">{kol.tradingStyle} · {formatNumber(kol.followers)} 粉丝</div>
                  </div>
                </div>

                {/* Trust Hub Scorecard */}
                {kolTrust && <SeasonalScorecard trustData={kolTrust} />}
              </div>
            )}

            {/* Control toggles */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={toggleDanmaku}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                  danmakuEnabled
                    ? "bg-white/[0.08] text-foreground"
                    : "bg-white/[0.03] text-muted-foreground"
                )}
              >
                <MessageSquare className="h-3 w-3" />
                弹幕 {danmakuEnabled ? "开" : "关"}
              </button>
              <button
                onClick={toggleAISubtitles}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                  aiSubtitlesEnabled
                    ? "bg-ai/10 text-ai"
                    : "bg-white/[0.03] text-muted-foreground"
                )}
              >
                <Sparkles className="h-3 w-3" />
                AI 字幕 {aiSubtitlesEnabled ? "开" : "关"}
              </button>
              <button
                onClick={toggleChatPanel}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all md:hidden",
                  chatPanelOpen
                    ? "bg-white/[0.08] text-foreground"
                    : "bg-white/[0.03] text-muted-foreground"
                )}
              >
                聊天
              </button>
            </div>
          </div>

          {/* Squad Invite Card */}
          {showSquadInvite && !inSquad && (
            <div className="mt-4">
              <SquadInviteCard
                onAccept={() => {
                  setShowSquadInvite(false);
                  setInSquad(true);
                }}
                onDismiss={() => setShowSquadInvite(false)}
              />
            </div>
          )}

          {/* Squad Dissolve Card */}
          {showSquadDissolve && (
            <div className="mt-4">
              <SquadDissolveCard onClose={() => setShowSquadDissolve(false)} />
            </div>
          )}

          {/* Backtest Result Card */}
          {showBacktest && activeBacktest && (
            <div ref={backtestRef} className="mt-4">
              <BacktestResultCard
                result={activeBacktest}
                onClose={() => {
                  setShowBacktest(false);
                  setActiveBacktest(null);
                }}
              />
            </div>
          )}

          {/* Quiz Card（每场直播最多 5 次） */}
          {showQuiz && activeQuiz && (
            <div className="mt-4">
              <QuizCard
                quiz={activeQuiz}
                onAnswer={(answer) => {
                  const answered = { ...activeQuiz, userAnswer: answer };
                  setActiveQuiz(answered);
                  setAnsweredQuizzes((prev) => [...prev, answered]);
                }}
                onDismiss={() => setShowQuiz(false)}
              />
            </div>
          )}

          {/* 本场学习收获 */}
          <div className="mt-4">
            <SessionGainsPanel />
          </div>

          {/* Previous Quiz Results */}
          <div className="mt-6 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <Sparkles className="h-4 w-4 text-ai" />
              历史答题
            </h3>
            {/* 本场已答 */}
            {answeredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="rounded-xl border border-primary/10 bg-primary/5 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{quiz.kolOpinion}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{quiz.context}</p>
                  </div>
                  <span className="flex-shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    已作答: {quiz.userAnswer}
                  </span>
                </div>
              </div>
            ))}
            {/* 往期已验证/已推翻 */}
            {mockQuizCards.filter(q => q.result !== "pending").map((quiz) => (
              <div
                key={quiz.id}
                className={cn(
                  "rounded-xl border p-4",
                  quiz.result === "validated"
                    ? "border-success/10 bg-success/5"
                    : "border-destructive/10 bg-destructive/5"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{quiz.kolOpinion}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{quiz.context}</p>
                  </div>
                  <span className={cn(
                    "flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    quiz.result === "validated" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                  )}>
                    {quiz.result === "validated" ? "已验证" : "已推翻"}
                  </span>
                </div>
                {quiz.aiAnalysis && (
                  <div className="mt-3 rounded-lg bg-white/[0.03] p-3">
                    <p className="text-xs leading-relaxed text-muted-foreground">{quiz.aiAnalysis}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Panel - Desktop */}
        {chatPanelOpen && (
          <div className="hidden w-80 flex-shrink-0 md:block">
            <ChatPanel
              streamId={streamId}
              className="sticky top-20 h-[calc(100vh-6rem)]"
              showCatchUp={showCatchUp}
              catchUpData={mockCatchUpData}
              onDismissCatchUp={() => setShowCatchUp(false)}
              timelineBlocks={mockTimelineBlocks}
              onSeekToTime={handleSeekToTime}
              onTriggerBacktest={handleTriggerBacktest}
              inSquad={inSquad}
              onGiftEvent={handleGiftEvent}
            />
          </div>
        )}
      </div>

      {/* Chat Panel - Mobile Bottom Sheet */}
      {chatPanelOpen && (
        <div className="fixed inset-x-0 bottom-16 z-40 h-80 md:hidden">
          <ChatPanel
            streamId={streamId}
            className="h-full rounded-t-2xl border-t"
            showCatchUp={showCatchUp}
            catchUpData={mockCatchUpData}
            onDismissCatchUp={() => setShowCatchUp(false)}
            timelineBlocks={mockTimelineBlocks}
            onSeekToTime={handleSeekToTime}
            onTriggerBacktest={handleTriggerBacktest}
            inSquad={inSquad}
            onGiftEvent={handleGiftEvent}
          />
        </div>
      )}

      {/* 模拟直播结束按钮 (Demo 用) */}
      <div className="mx-4 mt-6 mb-4">
        <button
          onClick={() => {
            setShowEndSummary(true);
            if (inSquad) {
              setShowSquadDissolve(true);
              setInSquad(false);
            }
          }}
          className="w-full rounded-xl border border-white/[0.06] bg-white/[0.03] py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          模拟直播结束 → 查看总结
        </button>
      </div>

      {/* 直播结束总结弹窗 */}
      <StreamEndSummary
        visible={showEndSummary}
        onClose={() => setShowEndSummary(false)}
        streamTitle={stream.title}
        kolName={kol?.displayName}
      />
    </div>
  );
}
