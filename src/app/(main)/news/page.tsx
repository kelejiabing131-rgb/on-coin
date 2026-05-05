"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/utils";
import {
  mockNewsArticles,
  categoryConfig,
  sentimentConfig,
  impactLevelLabel,
} from "@/data/mock-news";
import type { NewsCategory } from "@/types/news";
import { Newspaper, Sparkles } from "lucide-react";

type FilterTab = "all" | NewsCategory;

const tabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "breaking", label: "突发" },
  { key: "macro", label: "宏观" },
  { key: "industry", label: "行业" },
  { key: "regulation", label: "监管" },
];

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  // 过滤
  const filtered =
    activeTab === "all"
      ? mockNewsArticles
      : activeTab === "breaking"
      ? mockNewsArticles.filter((n) => n.isBreaking)
      : mockNewsArticles.filter((n) => n.category === activeTab);

  // 排序：突发置顶，再按时间倒序
  const sorted = [...filtered].sort((a, b) => {
    if (a.isBreaking && !b.isBreaking) return -1;
    if (!a.isBreaking && b.isBreaking) return 1;
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  return (
    <div className="p-4 md:p-6">
      {/* 页面标题 */}
      <div className="mb-6 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <Newspaper className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">实时资讯</h1>
          <p className="text-xs text-muted-foreground">
            AI 驱动的加密市场情报
          </p>
        </div>
      </div>

      {/* 分类 Tab */}
      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const catColor =
            tab.key !== "all" && tab.key in categoryConfig
              ? categoryConfig[tab.key as NewsCategory].color
              : undefined;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all",
                isActive
                  ? "bg-white/[0.1] text-foreground"
                  : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
              )}
              style={
                isActive && catColor
                  ? { background: `color-mix(in srgb, ${catColor} 15%, transparent)`, color: catColor }
                  : undefined
              }
            >
              {tab.key === "breaking" && "🔴 "}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 新闻列表 */}
      <div className="space-y-4">
        {sorted.map((article) => {
          const cat = categoryConfig[article.category];

          return (
            <div key={article.id}>
              {/* 时间标签 — 卡片外部上方 */}
              <div className="mb-1.5 flex items-center gap-2 px-1 text-xs">
                <span className="font-medium text-muted-foreground">
                  {new Date(article.publishedAt).toLocaleDateString("zh-CN", { year: "numeric", month: "numeric", day: "numeric" })}
                  {" "}
                  {new Date(article.publishedAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false })}
                </span>
                <span className="text-muted-foreground/40">
                  {timeAgo(article.publishedAt)}
                </span>
              </div>

              <article
                className={cn(
                  "rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]",
                  article.isBreaking && "border-l-2 border-l-destructive"
                )}
              >
                {/* 头部：分类 · 来源 */}
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      background: `color-mix(in srgb, ${cat.color} 15%, transparent)`,
                      color: cat.color,
                    }}
                  >
                    {article.isBreaking && "🔴 "}
                    {cat.label}
                  </span>
                  <span className="text-muted-foreground/50">·</span>
                  <span className="text-muted-foreground/70">
                    {article.source}
                  </span>
                </div>

              {/* 标题 */}
              <h2 className="text-base font-semibold leading-snug">
                {article.title}
              </h2>

              {/* 摘要 */}
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {article.summary}
              </p>

              {/* AI 分析区 */}
              <div className="mt-3 border-t border-white/[0.06] pt-3">
                <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-ai">
                  <Sparkles className="h-3 w-3" />
                  AI 分析
                </div>

                {/* 影响 pill 列表 */}
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {article.impacts.map((impact, idx) => {
                    const s = sentimentConfig[impact.sentiment];
                    return (
                      <span
                        key={idx}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium",
                          s.className
                        )}
                      >
                        <span className="font-bold">{impact.coin}</span>
                        <span>{s.icon}</span>
                        <span>{s.label}</span>
                        <span className="opacity-60">
                          {impactLevelLabel[impact.level]}
                        </span>
                      </span>
                    );
                  })}
                </div>

                {/* 因果链分析文本 */}
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {article.aiAnalysis}
                </p>
              </div>
            </article>
            </div>
          );
        })}
      </div>

      {/* 底部 padding for mobile nav */}
      <div className="h-4" />
    </div>
  );
}
