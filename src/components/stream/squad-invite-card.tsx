"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { mockSquadMembers } from "@/data/mock-squad";
import { Users, Sparkles, X, ChevronDown, ChevronUp } from "lucide-react";

interface SquadInviteCardProps {
  onAccept: () => void;
  onDismiss: () => void;
}

export function SquadInviteCard({ onAccept, onDismiss }: SquadInviteCardProps) {
  const [showMembers, setShowMembers] = useState(false);
  const otherMembers = mockSquadMembers.filter((m) => m.id !== "me");

  return (
    <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div className="relative overflow-hidden rounded-2xl border border-orange-400/20 bg-gradient-to-br from-orange-400/[0.08] to-orange-400/[0.02]">
        {/* 关闭按钮 */}
        <button
          onClick={onDismiss}
          className="absolute right-3 top-3 rounded-lg p-1 text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-5">
          {/* Header */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/20">
              <Users className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold">AI 为你匹配了同频小队</h3>
              <p className="text-xs text-muted-foreground">9 人快闪聊天室 · 直播结束自动解散</p>
            </div>
          </div>

          {/* AI 匹配说明 */}
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/[0.04] p-3">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-orange-400" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              根据你的关注币种、投资风格和认知水平，AI 为你匹配了 8 位观众。你们的观点可能不同，讨论会更有价值。
            </p>
          </div>

          {/* 成员头像预览 */}
          <div className="mt-3">
            <div className="flex items-center gap-1">
              <div className="flex -space-x-2">
                {otherMembers.slice(0, 5).map((member) => (
                  <div
                    key={member.id}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-primary/40 to-secondary/40 text-[10px] font-bold"
                  >
                    {member.avatar}
                  </div>
                ))}
                {otherMembers.length > 5 && (
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-white/[0.08] text-[10px] text-muted-foreground">
                    +{otherMembers.length - 5}
                  </div>
                )}
              </div>
              <button
                onClick={() => setShowMembers(!showMembers)}
                className="ml-2 flex items-center gap-0.5 text-[10px] text-orange-400 transition-colors hover:text-orange-300"
              >
                {showMembers ? "收起" : "查看成员"}
                {showMembers ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            </div>

            {/* 展开的成员列表 */}
            {showMembers && (
              <div className="mt-2 space-y-1.5 rounded-lg bg-white/[0.03] p-2">
                {otherMembers.map((member) => (
                  <div key={member.id} className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 text-[9px] font-bold">
                      {member.avatar}
                    </div>
                    <span className="text-xs font-medium">{member.name}</span>
                    <span className="text-[10px] text-muted-foreground/60">· {member.matchReason}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 操作按钮 */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={onAccept}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-400 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-500"
            >
              <Users className="h-4 w-4" />
              加入小队
            </button>
            <button
              onClick={onDismiss}
              className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              不了
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
