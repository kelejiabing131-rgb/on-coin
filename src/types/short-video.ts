export type ShortVideoSource = "kol_clip" | "imported" | "news_clip";

export interface ShortVideo {
  id: string;
  title: string;
  description: string;
  source: ShortVideoSource;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  kolId?: string;
  kolName?: string;
  kolAvatar?: string;
  originalStreamTitle?: string;
  importSource?: string;
  coins: string[];
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  publishedAt: string;
}
