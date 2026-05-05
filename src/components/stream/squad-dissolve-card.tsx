"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { mockSquadMembers } from "@/data/mock-squad";
import { Users, UserPlus, Check, X, Archive } from "lucide-react";

interface SquadDissolveCardProps {
  onClose: () => void;
}

export function SquadDissolveCard({ onClose }: SquadDissolveCardProps) {
  const otherMembers = mockSquadMembers.filter((m) => m.id !== "me");
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());

  const toggleFollow = (memberId: string) => {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      if (next.has(memberId)) {
        next.delete(memberId);
      } else {
        next.add(memberId);
      }
      return next;
    });
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div className="overflow-hidden rounded-2xl border border-orange-400/20 bg-gradient-to-br from-orange-400/[0.06] to-transparent">
        <div className="p-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/20">
                <Archive className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold">小队已解散</h3>
                <p className="text-xs text-muted-foreground">直播结束，聊天记录已归档为只读</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-muted-foreground/40 transition-colors hover:text-muted-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 关注队友 */}
          <p className="mt-4 text-xs text-muted-foreground">
            觉得谁聊得不错？关注 ta，下次可以私聊继续讨论：
          </p>

          <div className="mt-3 space-y-2">
            {otherMembers.map((member) => {
              const isFollowed = followedIds.has(member.id);
              return (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 text-xs font-bold">
                    {member.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-medium">{member.name}</span>
                    <p className="text-[10px] text-muted-foreground/60">{member.matchReason}</p>
                  </div>
                  <button
                    onClick={() => toggleFollow(member.id)}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-1.5 text-[10px] font-medium transition-all",
                      isFollowed
                        ? "border border-success/20 bg-success/10 text-success"
                        : "border border-white/[0.06] bg-white/[0.04] text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isFollowed ? (
                      <>
                        <Check className="h-3 w-3" />
                        已申请
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-3 w-3" />
                        关注
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {followedIds.size > 0 && (
            <p className="mt-3 text-center text-[10px] text-muted-foreground">
              已发送 {followedIds.size} 个关注申请，对方同意后即可私聊
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
