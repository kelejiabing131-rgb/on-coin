"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, Bell, Menu, ChevronLeft } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { ConsensusMapButton } from "@/components/ai/consensus-map/consensus-map-button";
import { cn } from "@/lib/utils";

function FearGreedBar() {
  const [hover, setHover] = useState<"fear" | "greed" | null>(null);
  const greed = 60;
  const fear = 100 - greed;
  const label =
    greed >= 75 ? "极度贪婪" : greed >= 55 ? "贪婪" : greed >= 45 ? "中性" : greed >= 25 ? "恐惧" : "极度恐惧";

  return (
    <div className="relative hidden items-center gap-2 lg:flex">
      <div className="flex flex-col items-center gap-1">
        <div className="flex w-36 items-center justify-between text-[9px]">
          <span
            className="cursor-help text-destructive/70 transition-colors hover:text-destructive"
            onMouseEnter={() => setHover("fear")}
            onMouseLeave={() => setHover(null)}
          >
            恐惧 {fear}%
          </span>
          <span className="font-medium text-muted-foreground">{label}</span>
          <span
            className="cursor-help text-success/70 transition-colors hover:text-success"
            onMouseEnter={() => setHover("greed")}
            onMouseLeave={() => setHover(null)}
          >
            贪婪 {greed}%
          </span>
        </div>
        <div
          className="flex h-2 w-36 overflow-hidden rounded-full bg-white/[0.06]"
          onMouseEnter={() => setHover(greed >= 50 ? "greed" : "fear")}
          onMouseLeave={() => setHover(null)}
        >
          <div
            className="rounded-l-full bg-gradient-to-r from-destructive to-destructive/70 transition-all duration-500"
            style={{ width: `${fear}%` }}
          />
          <div
            className="rounded-r-full bg-gradient-to-r from-success/70 to-success transition-all duration-500"
            style={{ width: `${greed}%` }}
          />
        </div>
      </div>

      {/* Tooltip */}
      {hover && (
        <div className="absolute left-1/2 top-full z-50 mt-2 w-64 -translate-x-1/2 animate-fade-in rounded-xl border border-white/[0.08] bg-card/95 p-3 shadow-xl backdrop-blur-xl">
          <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-white/[0.08] bg-card/95" />
          {hover === "fear" ? (
            <>
              <p className="text-xs font-semibold text-destructive">恐惧指数 {fear}%</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                市场处于恐惧状态，投资者情绪悲观，抛售压力增大。
                历史上恐惧往往伴随着价格低点，可能是逢低布局的机会，但也需警惕进一步下跌风险。
              </p>
              <p className="mt-1.5 text-[10px] text-destructive/60">
                {"\u201C别人恐惧时我贪婪\u201D —— 但请结合自身风险承受力判断"}
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-semibold text-success">贪婪指数 {greed}%</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                市场处于贪婪状态，投资者情绪乐观，追涨意愿强烈。
                过度贪婪往往预示市场过热，价格可能已偏离合理估值，需注意回调风险。
              </p>
              <p className="mt-1.5 text-[10px] text-success/60">
                {"\u201C别人贪婪时我恐惧\u201D —— 高位追涨需谨慎，注意止盈"}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  const isHomePage = pathname === "/home";

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-background/60 px-6 backdrop-blur-xl transition-all duration-300",
        sidebarOpen ? "ml-60" : "ml-[72px]"
      )}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* 返回按钮 */}
        {!isHomePage && (
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">返回</span>
          </button>
        )}

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索 KOL、币种、直播..."
            className="h-10 w-72 rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-primary/30 focus:outline-none focus:ring-1 focus:ring-primary/20"
          />
        </div>

        {/* Fear & Greed Index */}
        <FearGreedBar />
      </div>

      <div className="flex items-center gap-3">
        {/* Consensus Map Button */}
        <ConsensusMapButton />

        {/* Market Ticker */}
        <div className="hidden items-center gap-4 text-xs md:flex">
          <span className="text-muted-foreground">
            BTC{" "}
            <span className="font-mono text-success">$67,234</span>
          </span>
          <span className="text-muted-foreground">
            ETH{" "}
            <span className="font-mono text-destructive">$3,456</span>
          </span>
        </div>

        <div className="h-6 w-px bg-white/[0.08]" />

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground">
          <Bell className="h-5 w-5" />
          <div className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </button>

        {/* Avatar */}
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 text-sm font-semibold">
          C
        </button>
      </div>
    </header>
  );
}
