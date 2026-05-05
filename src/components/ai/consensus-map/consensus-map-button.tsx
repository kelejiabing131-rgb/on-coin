"use client";

import { Activity } from "lucide-react";
import { mockConsensusData } from "@/data/mock-consensus";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function ConsensusMapButton() {
  const btcData = mockConsensusData["BTC"];
  if (!btcData) return null;

  const { score, direction } = btcData.gauge;
  const scoreColor =
    score >= 60 ? "text-success" : score <= 40 ? "text-destructive" : "text-muted-foreground";

  return (
    <Link
      href="/home#consensus-map"
      className={cn(
        "hidden items-center gap-1.5 rounded-lg border border-ai/15 bg-ai/5 px-2.5 py-1.5 text-xs transition-all hover:border-ai/30 hover:bg-ai/10 md:flex"
      )}
    >
      <Activity className="h-3.5 w-3.5 text-ai" />
      <span className="text-ai/80">BTC</span>
      <span className={cn("font-mono font-medium", scoreColor)}>{score}</span>
      <span className="text-[10px] text-muted-foreground">{direction}</span>
    </Link>
  );
}
