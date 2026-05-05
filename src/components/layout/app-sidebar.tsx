"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import {
  Home,
  MessageCircle,
  Play,
  Newspaper,
  BarChart3,
  Trophy,
  User,
  Settings,
  ChevronLeft,
  Sparkles,
} from "lucide-react";

const navItems = [
  { href: "/home", label: "发现", icon: Home },
  { href: "/messages", label: "聊天", icon: MessageCircle },
  { href: "/videos", label: "视频", icon: Play },
  { href: "/news", label: "资讯", icon: Newspaper },
  { href: "/markets", label: "行情", icon: BarChart3 },
  { href: "/activities", label: "活动", icon: Trophy },
  { href: "/profile", label: "我的", icon: User },
  { href: "/profile/settings", label: "设置", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-white/[0.06] bg-background/80 backdrop-blur-xl transition-all duration-300",
        sidebarOpen ? "w-60" : "w-[72px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.jpg"
            alt="OnCoin"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl object-cover"
          />
          {sidebarOpen && (
            <span className="text-lg font-bold tracking-tight">OnCoin</span>
          )}
        </Link>
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              !sidebarOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-4 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/[0.08] text-foreground"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 flex-shrink-0 transition-colors",
                  isActive && "text-primary"
                )}
              />
              {sidebarOpen && <span>{item.label}</span>}
              {isActive && (
                <div className="absolute left-0 h-6 w-[3px] rounded-r-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* AI Assistant Button */}
      {sidebarOpen && (
        <div className="absolute bottom-6 left-3 right-3">
          <Link
            href="/onboarding"
            className="flex items-center gap-3 rounded-xl border border-ai/20 bg-ai/5 px-4 py-3 text-sm transition-all hover:bg-ai/10"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/20">
              <Sparkles className="h-4 w-4 text-ai" />
            </div>
            <div>
              <div className="font-medium text-ai">AI 助理</div>
              <div className="text-xs text-muted-foreground">个性化设置</div>
            </div>
          </Link>
        </div>
      )}
    </aside>
  );
}
