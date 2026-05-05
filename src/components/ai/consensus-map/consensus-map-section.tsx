"use client";

import { useState } from "react";
import { Sparkles, Globe, Users, Clock } from "lucide-react";
import { mockConsensusData, consensusCoins } from "@/data/mock-consensus";
import { SentimentGauge } from "./sentiment-gauge";
import { RationaleChart } from "./rationale-chart";
import { DivergenceCards } from "./divergence-cards";
import { cn } from "@/lib/utils";

export function ConsensusMapSection() {
  const [selectedCoin, setSelectedCoin] = useState<string>("BTC");
  const data = mockConsensusData[selectedCoin];

  if (!data) return null;

  return (
    <div className="rounded-2xl border border-ai/10 bg-gradient-to-br from-ai/[0.03] via-transparent to-primary/[0.02]">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-white/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/10">
            <Globe className="h-4 w-4 text-ai" />
          </div>
          <div>
            <h2 className="flex items-center gap-1.5 text-base font-semibold tracking-tight">
              <Sparkles className="h-3.5 w-3.5 text-ai" />
              AI 全平台共识地图
            </h2>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-0.5">
                <Clock className="h-2.5 w-2.5" />
                {data.gauge.timeWindow}
              </span>
              <span className="flex items-center gap-0.5">
                <Users className="h-2.5 w-2.5" />
                {data.gauge.kolCount} 位 KOL 参与
              </span>
            </div>
          </div>
        </div>

        {/* Coin selector */}
        <div className="flex gap-1.5">
          {consensusCoins.map((coin) => {
            const isActive = coin === selectedCoin;
            const coinData = mockConsensusData[coin];
            return (
              <button
                key={coin}
                onClick={() => setSelectedCoin(coin)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                  isActive
                    ? "bg-ai/15 text-ai shadow-sm shadow-ai/10"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                )}
              >
                <span>{coin}</span>
                {coinData && (
                  <span
                    className={cn(
                      "ml-1.5 font-mono text-[10px]",
                      coinData.gauge.score >= 60
                        ? "text-success"
                        : coinData.gauge.score <= 40
                          ? "text-destructive"
                          : "text-muted-foreground"
                    )}
                  >
                    {coinData.gauge.score}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content grid */}
      <div className="grid gap-5 p-5 lg:grid-cols-3">
        {/* Gauge */}
        <div className="flex items-center justify-center">
          <SentimentGauge data={data.gauge} />
        </div>

        {/* Rationale */}
        <div>
          <RationaleChart data={data.rationale} />
        </div>

        {/* Divergence */}
        <div>
          <DivergenceCards data={data.divergences} />
        </div>
      </div>
    </div>
  );
}
