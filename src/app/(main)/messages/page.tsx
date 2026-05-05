"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { mockConversations, mockMessages } from "@/data/mock-messages";
import type { Conversation, DirectMessage } from "@/types";
import {
  MessageCircle,
  ArrowLeft,
  Send,
  Users,
  Archive,
  Sparkles,
} from "lucide-react";

type TabFilter = "all" | "private" | "group" | "archive";

const tabs: { key: TabFilter; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "private", label: "私聊" },
  { key: "group", label: "群组" },
  { key: "archive", label: "归档" },
];

function filterConversations(conversations: Conversation[], tab: TabFilter) {
  switch (tab) {
    case "private":
      return conversations.filter((c) => c.type === "private");
    case "group":
      return conversations.filter((c) => c.type === "kol_group");
    case "archive":
      return conversations.filter((c) => c.type === "squad_archive");
    default:
      return conversations;
  }
}

function formatTime(isoString: string) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 1) {
    const mins = Math.floor(diffMs / (1000 * 60));
    return `${mins}分钟前`;
  }
  if (diffHours < 24) {
    return `${Math.floor(diffHours)}小时前`;
  }
  return `${Math.floor(diffHours / 24)}天前`;
}

function ConversationItem({
  conversation,
  isActive,
  onClick,
}: {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}) {
  const isArchive = conversation.type === "squad_archive";
  const isGroup = conversation.type === "kol_group";

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all",
        isActive
          ? "bg-white/[0.08]"
          : "hover:bg-white/[0.04]",
        isArchive && "opacity-60"
      )}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold",
            isArchive
              ? "bg-orange-400/10 text-orange-400"
              : isGroup
                ? "bg-primary/20 text-primary"
                : "bg-gradient-to-br from-primary/40 to-secondary/40"
          )}
        >
          {conversation.avatar}
        </div>
        {/* Online indicator */}
        {conversation.isOnline && (
          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-success" />
        )}
        {/* Group badge */}
        {isGroup && (
          <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[8px] text-white">
            <Users className="h-2.5 w-2.5" />
          </div>
        )}
        {/* Archive badge */}
        {isArchive && (
          <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-400 text-[8px] text-white">
            <Archive className="h-2.5 w-2.5" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className={cn("truncate text-sm font-medium", isArchive && "text-muted-foreground")}>
            {conversation.name}
          </span>
          <span className="flex-shrink-0 text-[10px] text-muted-foreground">
            {formatTime(conversation.lastMessageTime)}
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="truncate text-xs text-muted-foreground">
            {isArchive && <span className="mr-1 rounded bg-orange-400/10 px-1 py-0.5 text-[10px] text-orange-400">只读</span>}
            {isGroup && conversation.memberCount && (
              <span className="mr-1 text-muted-foreground/60">{conversation.memberCount}人 · </span>
            )}
            {conversation.lastMessage}
          </p>
          {conversation.unreadCount > 0 && (
            <span className="flex h-5 min-w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-medium text-primary-foreground">
              {conversation.unreadCount > 99 ? "99+" : conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function MessageBubble({ message }: { message: DirectMessage }) {
  const isAiSync = message.type === "ai_sync";

  if (message.isOwn) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] rounded-2xl rounded-br-md bg-primary/20 px-4 py-2.5">
          <p className="text-sm leading-relaxed">{message.content}</p>
          <p className="mt-1 text-right text-[10px] text-muted-foreground">
            {formatTime(message.timestamp)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2.5">
      <div
        className={cn(
          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold",
          isAiSync
            ? "bg-ai/20 text-ai"
            : "bg-gradient-to-br from-primary/40 to-secondary/40"
        )}
      >
        {message.senderAvatar}
      </div>
      <div className="max-w-[75%]">
        <p className={cn("mb-1 text-xs", isAiSync ? "text-ai" : "text-muted-foreground")}>
          {message.senderName}
        </p>
        <div
          className={cn(
            "rounded-2xl rounded-tl-md px-4 py-2.5",
            isAiSync
              ? "border border-ai/20 bg-ai/5"
              : "bg-white/[0.06]"
          )}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            {formatTime(message.timestamp)}
          </p>
        </div>
      </div>
    </div>
  );
}

function ChatArea({
  conversation,
  messages,
  onBack,
}: {
  conversation: Conversation | null;
  messages: DirectMessage[];
  onBack?: () => void;
}) {
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!conversation) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
        <MessageCircle className="mb-3 h-12 w-12 opacity-20" />
        <p className="text-sm">选择一个对话开始聊天</p>
      </div>
    );
  }

  const isReadOnly = conversation.isReadOnly;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        {onBack && (
          <button onClick={onBack} className="text-muted-foreground hover:text-foreground md:hidden">
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-sm font-bold">
          {conversation.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium">{conversation.name}</h3>
          <p className="text-xs text-muted-foreground">
            {conversation.type === "kol_group" && `${conversation.memberCount} 成员`}
            {conversation.type === "private" && (conversation.isOnline ? "在线" : "离线")}
            {conversation.type === "squad_archive" && (
              <span className="text-orange-400">{conversation.squadSize} 人小队 · 只读归档</span>
            )}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {!isReadOnly ? (
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入消息..."
              className="h-10 flex-1 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 text-sm placeholder:text-muted-foreground/50 focus:border-primary/30 focus:outline-none"
            />
            <button
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                inputValue.trim()
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/[0.06] text-muted-foreground"
              )}
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-orange-400/5 py-3 text-xs text-orange-400">
            <Archive className="h-3.5 w-3.5" />
            直播已结束，聊天记录已归档为只读
          </div>
        </div>
      )}
    </div>
  );
}

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState<TabFilter>("all");
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const filtered = filterConversations(mockConversations, activeTab);
  const selectedConv = selectedConvId
    ? mockConversations.find((c) => c.id === selectedConvId) || null
    : null;
  const messages = selectedConvId ? mockMessages[selectedConvId] || [] : [];

  const handleSelectConversation = (convId: string) => {
    setSelectedConvId(convId);
    setMobileShowChat(true);
  };

  const handleBackToList = () => {
    setMobileShowChat(false);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col md:h-[calc(100vh-2rem)]">
      {/* Tab Filter */}
      <div className="flex gap-1 border-b border-white/[0.06] px-4 py-2 md:px-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
              activeTab === tab.key
                ? "bg-white/[0.08] text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex min-h-0 flex-1">
        {/* Conversation List - Desktop always visible, Mobile conditionally */}
        <div
          className={cn(
            "flex-shrink-0 overflow-y-auto border-r border-white/[0.06] md:block md:w-80",
            mobileShowChat ? "hidden" : "w-full"
          )}
        >
          <div className="space-y-0.5 p-2">
            {filtered.map((conv) => (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                isActive={conv.id === selectedConvId}
                onClick={() => handleSelectConversation(conv.id)}
              />
            ))}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-20 text-muted-foreground">
                <MessageCircle className="mb-2 h-8 w-8 opacity-20" />
                <p className="text-xs">暂无对话</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area - Desktop always visible, Mobile conditionally */}
        <div
          className={cn(
            "min-w-0 flex-1 md:block",
            mobileShowChat ? "block" : "hidden"
          )}
        >
          <ChatArea
            conversation={selectedConv}
            messages={messages}
            onBack={handleBackToList}
          />
        </div>
      </div>
    </div>
  );
}
