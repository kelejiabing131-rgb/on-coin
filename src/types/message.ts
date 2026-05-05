export type ConversationType = "private" | "kol_group" | "squad_archive";

export interface Conversation {
  id: string;
  type: ConversationType;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  // 私聊
  userId?: string;
  isOnline?: boolean;
  // KOL 群
  kolId?: string;
  memberCount?: number;
  // 小队归档
  streamId?: string;
  streamTitle?: string;
  squadSize?: number;
  isReadOnly?: boolean;
}

export interface DirectMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
  type: "text" | "ai_sync";
}
