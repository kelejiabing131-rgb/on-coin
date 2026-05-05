"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { coins, coinMap } from "@/data/mock-coins";
import { generateMockCandles, mockKOLAnnotations } from "@/data/mock-energy-ball";
import { SVGCandlestick } from "../svg-candlestick";
import { ChevronDown, MapPin } from "lucide-react";

const timeframes = ["1H", "4H", "1D", "1W"] as const;

export function KLineChartWindow() {
  const [selectedCoin, setSelectedCoin] = useState("BTC");
  const [timeframe, setTimeframe] = useState<(typeof timeframes)[number]>("4H");
  const [showCoinPicker, setShowCoinPicker] = useState(false);

  const coinInfo = coinMap[selectedCoin] || coins[0];
  const annotations = mockKOLAnnotations[selectedCoin] || [];

  // 根据币种 + 周期生成 mock 蜡烛数据
  const candles = useMemo(
    () => generateMockCandles(coinInfo.price, 24),
    [selectedCoin, timeframe] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const currentPrice = candles.length > 0 ? candles[candles.length - 1].close : coinInfo.price;

  return (
    <div className="flex h-full flex-col">
      {/* 币种选择器 */}
      <div className="relative border-b border-white/[0.06] px-4 py-2">
        <button
          onClick={() => setShowCoinPicker(!showCoinPicker)}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold transition-colors hover:bg-white/[0.06]"
        >
          <span style={{ color: coinInfo.color }}>{selectedCoin}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>

        {/* 下拉菜单 */}
        {showCoinPicker && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowCoinPicker(false)} />
            <div className="absolute left-4 top-full z-20 mt-1 max-h-48 w-40 overflow-y-auto rounded-xl border border-white/[0.1] bg-card/98 py-1 shadow-xl backdrop-blur-2xl">
              {coins.slice(0, 8).map((c) => (
                <button
                  key={c.symbol}
                  onClick={() => {
                    setSelectedCoin(c.symbol);
                    setShowCoinPicker(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-1.5 text-xs transition-colors hover:bg-white/[0.06]",
                    selectedCoin === c.symbol && "text-primary"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  <span>{c.symbol}</span>
                  <span className="text-muted-foreground">{c.name}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* K 线图 */}
      <div className="flex-1 px-2 py-3">
        <SVGCandlestick
          candles={candles}
          annotations={annotations}
          width={296}
          height={200}
        />
      </div>

      {/* 时间周期 */}
      <div className="flex gap-1 border-t border-white/[0.06] px-4 py-2">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={cn(
              "flex-1 rounded-lg py-1 text-[11px] font-medium transition-colors",
              timeframe === tf
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tf}
          </button>
        ))}
      </div>

      {/* 底部信息 */}
      <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold">
            ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span
            className={cn(
              "text-[11px] font-medium",
              coinInfo.change24h >= 0 ? "text-success" : "text-destructive"
            )}
          >
            {coinInfo.change24h >= 0 ? "+" : ""}
            {coinInfo.change24h}%
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
          <MapPin className="h-2.5 w-2.5" />
          KOL在聊
        </div>
      </div>
    </div>
  );
}
