"use client";

import { cn } from "@/lib/utils";
import type { VoiceRoomParticipant } from "@/types";
import { Mic, MicOff, Crown, Plus } from "lucide-react";

interface SpeakerGridProps {
  participants: VoiceRoomParticipant[];
  maxSpeakers: number;
}

export function SpeakerGrid({ participants, maxSpeakers }: SpeakerGridProps) {
  const host = participants.find((p) => p.role === "host");
  const speakers = participants.filter((p) => p.role === "speaker");

  // 空位数量（不含 Host）
  const emptySlots = Math.max(0, maxSpeakers - 1 - speakers.length);

  return (
    <div className="flex flex-col items-center">
      {/* ─── KOL / Host 区域（居中、大头像） ─── */}
      {host && <HostSlot participant={host} />}

      {/* ─── 分隔线 ─── */}
      <div className="my-5 flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-white/[0.08]" />
        <span className="text-[10px] font-medium tracking-wider text-muted-foreground/50">
          连麦嘉宾
        </span>
        <div className="h-px flex-1 bg-white/[0.08]" />
      </div>

      {/* ─── Speaker 网格（4列） ─── */}
      <div className="grid w-full grid-cols-4 gap-x-3 gap-y-4">
        {speakers.map((speaker) => (
          <SpeakerSlot key={speaker.id} participant={speaker} />
        ))}
        {/* 空位 */}
        {Array.from({ length: emptySlots }).map((_, idx) => (
          <EmptySlot key={`empty-${idx}`} />
        ))}
      </div>
    </div>
  );
}

/* ─── Host 大头像 ─── */
function HostSlot({ participant }: { participant: VoiceRoomParticipant }) {
  const isSpeaking = participant.isSpeaking && !participant.isMuted;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        {/* 声纹脉冲 */}
        {isSpeaking && (
          <div className="absolute -inset-2.5 rounded-full voice-speaking bg-yellow-400/15" />
        )}

        <div
          className={cn(
            "relative flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold",
            "bg-gradient-to-br from-yellow-400/30 to-orange-400/30",
            "ring-2 ring-yellow-400/50",
            isSpeaking && "ring-[3px] ring-yellow-400/70"
          )}
        >
          {participant.avatar}

          {/* 皇冠 */}
          <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/30">
            <Crown className="h-3.5 w-3.5 text-yellow-900" />
          </div>

          {/* 麦克风状态 */}
          {participant.isMuted ? (
            <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive/80">
              <MicOff className="h-3 w-3 text-white" />
            </div>
          ) : isSpeaking ? (
            <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-success">
              <Mic className="h-3 w-3 text-white" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="text-center">
        <div className="text-sm font-semibold text-yellow-400">
          {participant.displayName}
        </div>
        <div className="text-[10px] text-yellow-400/60">主持人</div>
      </div>
    </div>
  );
}

/* ─── Speaker 小头像 ─── */
function SpeakerSlot({ participant }: { participant: VoiceRoomParticipant }) {
  const isSpeaking = participant.isSpeaking && !participant.isMuted;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative">
        {isSpeaking && (
          <div className="absolute -inset-1.5 rounded-full voice-speaking bg-primary/20" />
        )}

        <div
          className={cn(
            "relative flex h-14 w-14 items-center justify-center rounded-full text-base font-bold transition-all",
            "bg-gradient-to-br from-primary/25 to-secondary/25",
            "ring-1 ring-white/[0.12]",
            isSpeaking && "ring-2 ring-primary/60",
            participant.isMuted && "opacity-50"
          )}
        >
          {participant.avatar}

          {/* 静音标记 */}
          {participant.isMuted && (
            <div className="absolute -bottom-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-destructive/80">
              <MicOff className="h-2.5 w-2.5 text-white" />
            </div>
          )}

          {/* 正在说话 */}
          {isSpeaking && (
            <div className="absolute -bottom-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-success">
              <Mic className="h-2.5 w-2.5 text-white" />
            </div>
          )}
        </div>
      </div>

      <span className="max-w-[72px] truncate text-[11px] font-medium text-foreground/70">
        {participant.displayName}
      </span>
    </div>
  );
}

/* ─── 空位 ─── */
function EmptySlot() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-white/[0.1] bg-white/[0.02]">
        <Plus className="h-4 w-4 text-muted-foreground/30" />
      </div>
      <span className="text-[10px] text-muted-foreground/30">加入连麦</span>
    </div>
  );
}
