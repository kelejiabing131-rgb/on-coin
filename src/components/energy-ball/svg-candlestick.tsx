"use client";

import type { CandleData, KOLAnnotation } from "@/types";

interface SVGCandlestickProps {
  candles: CandleData[];
  annotations?: KOLAnnotation[];
  width?: number;
  height?: number;
}

export function SVGCandlestick({
  candles,
  annotations = [],
  width = 280,
  height = 160,
}: SVGCandlestickProps) {
  if (candles.length === 0) return null;

  const padding = { top: 8, right: 8, bottom: 4, left: 4 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  // 计算价格范围（包括标注线）
  const allPrices = candles.flatMap((c) => [c.high, c.low]);
  annotations.forEach((a) => allPrices.push(a.price));
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const priceRange = maxPrice - minPrice || 1;

  const priceToY = (price: number) =>
    padding.top + chartH - ((price - minPrice) / priceRange) * chartH;

  const barWidth = Math.max(2, (chartW / candles.length) * 0.6);
  const barGap = chartW / candles.length;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      {/* KOL 标注线 */}
      {annotations.map((ann, i) => {
        const y = priceToY(ann.price);
        const color =
          ann.type === "support"
            ? "#22c55e"
            : ann.type === "resistance"
              ? "#ef4444"
              : "#f59e0b";
        return (
          <g key={i}>
            <line
              x1={padding.left}
              y1={y}
              x2={width - padding.right}
              y2={y}
              stroke={color}
              strokeWidth={1}
              strokeDasharray="4,3"
              opacity={0.5}
            />
            <text
              x={width - padding.right}
              y={y - 3}
              fill={color}
              fontSize={8}
              textAnchor="end"
              opacity={0.8}
            >
              {ann.label}
            </text>
          </g>
        );
      })}

      {/* 蜡烛图 */}
      {candles.map((candle, i) => {
        const cx = padding.left + i * barGap + barGap / 2;
        const isUp = candle.close >= candle.open;
        const color = isUp ? "#22c55e" : "#ef4444";
        const bodyTop = priceToY(Math.max(candle.open, candle.close));
        const bodyBottom = priceToY(Math.min(candle.open, candle.close));
        const bodyHeight = Math.max(1, bodyBottom - bodyTop);

        return (
          <g key={i}>
            {/* 影线 */}
            <line
              x1={cx}
              y1={priceToY(candle.high)}
              x2={cx}
              y2={priceToY(candle.low)}
              stroke={color}
              strokeWidth={1}
              opacity={0.7}
            />
            {/* 实体 */}
            <rect
              x={cx - barWidth / 2}
              y={bodyTop}
              width={barWidth}
              height={bodyHeight}
              fill={isUp ? color : color}
              opacity={0.9}
              rx={0.5}
            />
          </g>
        );
      })}
    </svg>
  );
}
