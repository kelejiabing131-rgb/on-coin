export type GiftTier = "small" | "medium" | "large";

export interface Gift {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  price: number;
  tier: GiftTier;
  color: string;
  description: string;
}

export interface GiftEvent {
  id: string;
  giftId: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  timestamp: string;
  tier: GiftTier;
}
