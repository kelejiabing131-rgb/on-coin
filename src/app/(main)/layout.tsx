"use client";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { EnergyBall } from "@/components/energy-ball/energy-ball";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen">
      <AppSidebar />
      <AppHeader />
      <main
        className={cn(
          "min-h-[calc(100vh-4rem)] pb-20 transition-all duration-300 md:pb-0",
          sidebarOpen ? "ml-0 md:ml-60" : "ml-0 md:ml-[72px]"
        )}
      >
        {children}
      </main>
      <MobileNav />
      <EnergyBall />
    </div>
  );
}
