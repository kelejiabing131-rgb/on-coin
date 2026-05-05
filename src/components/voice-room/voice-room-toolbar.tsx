"use client";

import { cn } from "@/lib/utils";
import { Mic, MicOff, Hand, MessageSquare, Share2, LogOut } from "lucide-react";

interface VoiceRoomToolbarProps {
  isSpeaker: boolean;
  isMuted: boolean;
  isHandRaised: boolean;
  onToggleMute: () => void;
  onToggleHand: () => void;
  onToggleChat: () => void;
  onLeave: () => void;
}

export function VoiceRoomToolbar({
  isSpeaker,
  isMuted,
  isHandRaised,
  onToggleMute,
  onToggleHand,
  onToggleChat,
  onLeave,
}: VoiceRoomToolbarProps) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-3">
      {/* 麦克风 */}
      <button
        onClick={onToggleMute}
        disabled={!isSpeaker}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full transition-all",
          isSpeaker
            ? isMuted
              ? "bg-destructive/20 text-destructive hover:bg-destructive/30"
              : "bg-success/20 text-success hover:bg-success/30"
            : "bg-white/[0.04] text-muted-foreground/30 cursor-not-allowed"
        )}
      >
        {isMuted || !isSpeaker ? (
          <MicOff className="h-5 w-5" />
        ) : (
          <Mic className="h-5 w-5" />
        )}
      </button>

      {/* 举手 */}
      {!isSpeaker && (
        <button
          onClick={onToggleHand}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full transition-all",
            isHandRaised
              ? "bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30"
              : "bg-white/[0.06] text-muted-foreground hover:bg-white/[0.1] hover:text-foreground"
          )}
        >
          <Hand className="h-5 w-5" />
        </button>
      )}

      {/* 聊天（移动端切换） */}
      <button
        onClick={onToggleChat}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06] text-muted-foreground transition-all hover:bg-white/[0.1] hover:text-foreground md:hidden"
      >
        <MessageSquare className="h-5 w-5" />
      </button>

      {/* 分享 */}
      <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06] text-muted-foreground transition-all hover:bg-white/[0.1] hover:text-foreground">
        <Share2 className="h-5 w-5" />
      </button>

      {/* 离开 */}
      <button
        onClick={onLeave}
        className="flex h-11 items-center gap-2 rounded-full bg-destructive/15 px-5 text-sm font-medium text-destructive transition-all hover:bg-destructive/25"
      >
        <LogOut className="h-4 w-4" />
        离开
      </button>
    </div>
  );
}
