"use client";

import { MessageCircle, Clock, Users } from "lucide-react";
import type { ChatPanelTab } from "@/types/timeline";
import { cn } from "@/lib/utils";

interface ChatPanelTabsProps {
  activeTab: ChatPanelTab;
  onTabChange: (tab: ChatPanelTab) => void;
  messageCount: number;
  showSquad?: boolean;
  squadMemberCount?: number;
}

export function ChatPanelTabs({
  activeTab,
  onTabChange,
  messageCount,
  showSquad = false,
  squadMemberCount = 0,
}: ChatPanelTabsProps) {
  return (
    <div className="flex border-b border-white/[0.06]">
      <button
        onClick={() => onTabChange("chat")}
        className={cn(
          "relative flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors",
          activeTab === "chat"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground/70"
        )}
      >
        <MessageCircle className="h-3.5 w-3.5" />
        聊天
        <span className="text-[10px] text-muted-foreground">{messageCount}</span>
        {activeTab === "chat" && (
          <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-primary" />
        )}
      </button>
      <button
        onClick={() => onTabChange("timeline")}
        className={cn(
          "relative flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors",
          activeTab === "timeline"
            ? "text-ai"
            : "text-muted-foreground hover:text-foreground/70"
        )}
      >
        <Clock className="h-3.5 w-3.5" />
        时间轴
        {activeTab === "timeline" && (
          <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-ai" />
        )}
      </button>
      {showSquad && (
        <button
          onClick={() => onTabChange("squad")}
          className={cn(
            "relative flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors",
            activeTab === "squad"
              ? "text-orange-400"
              : "text-muted-foreground hover:text-foreground/70"
          )}
        >
          <Users className="h-3.5 w-3.5" />
          小队
          <span className="text-[10px] text-muted-foreground">{squadMemberCount}</span>
          {activeTab === "squad" && (
            <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-orange-400" />
          )}
        </button>
      )}
    </div>
  );
}
