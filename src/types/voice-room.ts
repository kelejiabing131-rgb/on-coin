export type VoiceRoomRole = "host" | "speaker" | "listener";

export interface VoiceRoomParticipant {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  role: VoiceRoomRole;
  isMuted: boolean;
  isSpeaking: boolean;
}

export interface VoiceRoom {
  id: string;
  hostKolId: string;
  title: string;
  description: string;
  status: "live" | "upcoming" | "ended";
  topics: string[];
  listenerCount: number;
  maxSpeakers: number;
  startedAt: string;
  endedAt?: string;
}

export interface HandRaiseRequest {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  timestamp: string;
}
