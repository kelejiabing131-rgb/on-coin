"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { cn, formatNumber } from "@/lib/utils";
import { mockVoiceRooms, mockVoiceRoomParticipants, mockHandRaises, mockVoiceRoomChat, generateVoiceRoomChat } from "@/data/mock-voice-rooms";
import { mockKOLs } from "@/data/mock-kols";
import { CoinBadge } from "@/components/shared/coin-badge";
import { SpeakerGrid } from "@/components/voice-room/speaker-grid";
import { VoiceRoomToolbar } from "@/components/voice-room/voice-room-toolbar";
import { GiftPanel } from "@/components/gift/gift-panel";
import { GiftAnimation } from "@/components/gift/gift-animation";
import { generateGiftMessage } from "@/data/mock-gifts";
import type { VoiceRoomParticipant, HandRaiseRequest, ChatMessage, Gift, GiftTier } from "@/types";
import {
  ChevronLeft,
  Radio,
  Users,
  Hand,
  Check,
  X,
  Send,
  Smile,
  Gift as GiftIcon,
} from "lucide-react";

export default function VoiceRoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.roomId as string;

  const room = mockVoiceRooms.find((r) => r.id === roomId) || mockVoiceRooms[0];
  const hostKol = mockKOLs.find((k) => k.id === room.hostKolId);

  // 参与者状态
  const [participants, setParticipants] = useState<VoiceRoomParticipant[]>(
    mockVoiceRoomParticipants
  );

  // 举手队列
  const [handRaises, setHandRaises] = useState<HandRaiseRequest[]>([]);

  // 当前用户状态（Demo：默认是 listener）
  const [myRole, setMyRole] = useState<"host" | "speaker" | "listener">("listener");
  const [isMuted, setIsMuted] = useState(true);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [showChat, setShowChat] = useState(true);

  // 聊天
  const [messages, setMessages] = useState<ChatMessage[]>(mockVoiceRoomChat);
  const [chatInput, setChatInput] = useState("");
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // 礼物
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [activeGiftAnim, setActiveGiftAnim] = useState<{
    giftId: string;
    tier: GiftTier;
    senderName: string;
  } | null>(null);

  // 模拟声纹动效：随机切换 Speaker 的 isSpeaking 状态
  useEffect(() => {
    const interval = setInterval(() => {
      setParticipants((prev) =>
        prev.map((p) => {
          if (p.isMuted) return { ...p, isSpeaking: false };
          if (p.role === "host") {
            // Host 70% 时间在说话
            return { ...p, isSpeaking: Math.random() > 0.3 };
          }
          // Speaker 30% 时间在说话
          return { ...p, isSpeaking: Math.random() > 0.7 };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // 模拟聊天消息
  useEffect(() => {
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, generateVoiceRoomChat(roomId)]);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, [roomId]);

  // 模拟礼物消息
  useEffect(() => {
    const interval = setInterval(() => {
      const giftMsg = generateGiftMessage(roomId);
      setMessages((prev) => [...prev, giftMsg]);
    }, 10000 + Math.random() * 10000);
    return () => clearInterval(interval);
  }, [roomId]);

  // 自动滚动聊天
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  // 模拟举手请求：8 秒后出现
  useEffect(() => {
    const timer = setTimeout(() => {
      setHandRaises(mockHandRaises);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // 通过举手
  const handleApproveRaise = useCallback((request: HandRaiseRequest) => {
    const newSpeaker: VoiceRoomParticipant = {
      id: request.userId,
      username: request.username,
      displayName: request.displayName,
      avatar: request.avatar,
      role: "speaker",
      isMuted: false,
      isSpeaking: false,
    };
    setParticipants((prev) => [...prev, newSpeaker]);
    setHandRaises((prev) => prev.filter((r) => r.id !== request.id));
  }, []);

  // 拒绝举手
  const handleRejectRaise = useCallback((requestId: string) => {
    setHandRaises((prev) => prev.filter((r) => r.id !== requestId));
  }, []);

  // 发送聊天
  const handleSend = () => {
    if (!chatInput.trim()) return;
    const msg: ChatMessage = {
      id: `vr-msg-self-${Date.now()}`,
      streamId: roomId,
      userId: "current-user",
      username: "我",
      avatar: "",
      content: chatInput.trim(),
      type: "text",
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
    setChatInput("");
  };

  // 发送礼物
  const handleSendGift = useCallback((gift: Gift) => {
    const msg: ChatMessage = {
      id: `vr-gift-self-${Date.now()}`,
      streamId: roomId,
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

    // 中/大型触发动效
    if (gift.tier === "medium" || gift.tier === "large") {
      setActiveGiftAnim({
        giftId: gift.id,
        tier: gift.tier,
        senderName: "我",
      });
    }
  }, [roomId]);

  return (
    <div className="p-4 md:p-6">
      {/* 顶部导航栏 */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold">{room.title}</h1>
            {hostKol && (
              <span className="text-xs text-muted-foreground">
                {hostKol.displayName} 的语音厅
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {room.status === "live" && (
            <span className="flex items-center gap-1.5 rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive">
              <Radio className="h-3 w-3" />
              <span className="live-indicator inline-block h-1.5 w-1.5 rounded-full bg-destructive" />
              LIVE
            </span>
          )}
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            {formatNumber(room.listenerCount)} 在听
          </span>
        </div>
      </div>

      <div className="flex gap-4">
        {/* 左侧：Speaker 网格 + 房间信息 + 举手队列 + 工具栏 */}
        <div className="min-w-0 flex-1">
          {/* Speaker 网格 + 房间信息（紫色渐变背景） */}
          <div className="overflow-hidden rounded-2xl border border-purple-500/10 bg-gradient-to-b from-purple-950/40 via-[#1a0a2e]/60 to-card">
            {/* 房间标题区 */}
            <div className="border-b border-white/[0.06] px-6 py-4 text-center">
              <div className="flex flex-wrap justify-center gap-1.5">
                {room.topics.map((topic) => (
                  <CoinBadge key={topic} symbol={topic} />
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {room.description}
              </p>
            </div>

            {/* Speaker 网格 */}
            <div className="px-6 py-6">
              <SpeakerGrid
                participants={participants}
                maxSpeakers={room.maxSpeakers}
              />
            </div>
          </div>

          {/* 举手队列 */}
          {handRaises.length > 0 && (
            <div className="mt-4 rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.04] p-4">
              <div className="mb-3 flex items-center gap-2">
                <Hand className="h-4 w-4 text-yellow-400" />
                <span className="text-xs font-medium text-yellow-400">
                  举手申请 ({handRaises.length})
                </span>
              </div>
              <div className="space-y-2">
                {handRaises.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 text-[10px] font-bold">
                        {request.avatar}
                      </div>
                      <span className="text-xs font-medium">
                        {request.displayName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleApproveRaise(request)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-success/20 text-success transition-colors hover:bg-success/30"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleRejectRaise(request.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-destructive/20 text-destructive transition-colors hover:bg-destructive/30"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demo 角色切换 */}
          <div className="mt-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
            <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
              Demo 角色切换
            </div>
            <div className="flex gap-2">
              {(["listener", "speaker", "host"] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setMyRole(role);
                    if (role === "speaker" || role === "host") {
                      setIsMuted(false);
                      setIsHandRaised(false);
                    } else {
                      setIsMuted(true);
                    }
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    myRole === role
                      ? "bg-primary/15 text-primary border border-primary/20"
                      : "bg-white/[0.04] text-muted-foreground hover:bg-white/[0.08]"
                  )}
                >
                  {role === "listener" && "听众"}
                  {role === "speaker" && "Speaker"}
                  {role === "host" && "Host"}
                </button>
              ))}
            </div>
          </div>

          {/* 底部工具栏 */}
          <div className="mt-4">
            <VoiceRoomToolbar
              isSpeaker={myRole === "speaker" || myRole === "host"}
              isMuted={isMuted}
              isHandRaised={isHandRaised}
              onToggleMute={() => setIsMuted(!isMuted)}
              onToggleHand={() => setIsHandRaised(!isHandRaised)}
              onToggleChat={() => setShowChat(!showChat)}
              onLeave={() => router.back()}
            />
          </div>
        </div>

        {/* 右侧：聊天面板（桌面端） */}
        <div className="hidden w-80 flex-shrink-0 md:block">
          <div className="sticky top-20 flex h-[calc(100vh-6rem)] flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02]">
            {/* 聊天头部 */}
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="text-sm font-medium">聊天</span>
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-muted-foreground">
                {messages.length}
              </span>
            </div>

            {/* 消息列表 */}
            <div
              ref={chatScrollRef}
              className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3"
            >
              {messages.map((msg) =>
                msg.type === "gift" ? (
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
                ) : (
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
                )
              )}
            </div>

            {/* 礼物选择面板 */}
            {showGiftPanel && (
              <GiftPanel
                onSendGift={handleSendGift}
                onClose={() => setShowGiftPanel(false)}
              />
            )}

            {/* 输入框 */}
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
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="发送消息..."
                  className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/40 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!chatInput.trim()}
                  className={cn(
                    "rounded-lg p-2 transition-all",
                    chatInput.trim()
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground/30"
                  )}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 移动端聊天面板 */}
      {showChat && (
        <div className="fixed inset-x-0 bottom-16 z-40 h-80 md:hidden">
          <div className="flex h-full flex-col rounded-t-2xl border-t border-white/[0.06] bg-card">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="text-sm font-medium">聊天</span>
            </div>
            <div className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
              {messages.slice(-20).map((msg) =>
                msg.type === "gift" ? (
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
                    </div>
                  </div>
                ) : (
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
                )
              )}
            </div>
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
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="发送消息..."
                  className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/40 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!chatInput.trim()}
                  className={cn(
                    "rounded-lg p-2 transition-all",
                    chatInput.trim()
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground/30"
                  )}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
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

    </div>
  );
}
