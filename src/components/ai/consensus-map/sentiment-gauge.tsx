"use client";

import type { ConsensusGauge } from "@/types/consensus";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SentimentGaugeProps {
  data: ConsensusGauge;
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

/** Draw arc from fromDeg to toDeg along the top semicircle (fromDeg > toDeg) */
function semiArc(cx: number, cy: number, r: number, fromDeg: number, toDeg: number) {
  if (fromDeg - toDeg < 0.5) return "";
  const a = polar(cx, cy, r, fromDeg);
  const b = polar(cx, cy, r, toDeg);
  const large = fromDeg - toDeg > 180 ? 1 : 0;
  // sweep=1 = clockwise in SVG y-down = left→right through top of semicircle
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
}

export function SentimentGauge({ data }: SentimentGaugeProps) {
  const cx = 160;
  const cy = 148;
  const R = 115;

  const { bullish, bearish, neutral } = data.distribution;

  // Convert percentages to degrees (total semicircle = 180°)
  const bearishDeg = (bearish / 100) * 180;
  const neutralDeg = (neutral / 100) * 180;
  const bullishDeg = (bullish / 100) * 180;

  // Arc segments: left (180°) → right (0°)
  // Bearish (red): leftmost
  const bearFrom = 180;
  const bearTo = 180 - bearishDeg;
  // Neutral (gray): middle
  const neutFrom = bearTo;
  const neutTo = neutFrom - neutralDeg;
  // Bullish (green): rightmost
  const bullFrom = neutTo;
  const bullTo = 0;

  // Needle position based on score
  const needleAngle = 180 - (data.score / 100) * 180;
  const tipLen = R - 28;
  const tip = polar(cx, cy, tipLen, needleAngle);
  const tailLen = 16;
  const tail = polar(cx, cy, tailLen, needleAngle + 180);
  const baseW = 4;
  const base1 = polar(cx, cy, baseW, needleAngle + 90);
  const base2 = polar(cx, cy, baseW, needleAngle - 90);

  // Needle color
  const scoreColor =
    data.score >= 65
      ? "#22c55e"
      : data.score >= 45
        ? "#94a3b8"
        : "#ef4444";

  const DeltaIcon =
    data.scoreDelta > 0 ? TrendingUp : data.scoreDelta < 0 ? TrendingDown : Minus;
  const deltaColor =
    data.scoreDelta > 0
      ? "text-success"
      : data.scoreDelta < 0
        ? "text-destructive"
        : "text-muted-foreground";

  // Ticks
  const minorTicks = Array.from({ length: 21 }, (_, i) => i * 5);
  const majorTicks = [0, 25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 320 185" className="w-full max-w-[300px]">
        <defs>
          <filter id="ng" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hs" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Background track */}
        <path
          d={semiArc(cx, cy, R, 180, 0)}
          fill="none"
          stroke="hsl(220, 15%, 12%)"
          strokeWidth={20}
          strokeLinecap="round"
        />

        {/* Bearish arc (red) */}
        {bearishDeg > 1 && (
          <path
            d={semiArc(cx, cy, R, bearFrom, bearTo)}
            fill="none"
            stroke="#ef4444"
            strokeWidth={14}
            strokeLinecap="butt"
            opacity={0.8}
          />
        )}

        {/* Neutral arc (gray) */}
        {neutralDeg > 1 && (
          <path
            d={semiArc(cx, cy, R, neutFrom, neutTo)}
            fill="none"
            stroke="#475569"
            strokeWidth={14}
            strokeLinecap="butt"
            opacity={0.6}
          />
        )}

        {/* Bullish arc (green) */}
        {bullishDeg > 1 && (
          <path
            d={semiArc(cx, cy, R, bullFrom, bullTo)}
            fill="none"
            stroke="#22c55e"
            strokeWidth={14}
            strokeLinecap="butt"
            opacity={0.8}
          />
        )}

        {/* Round caps on the ends */}
        {(() => {
          const left = polar(cx, cy, R, 180);
          const right = polar(cx, cy, R, 0);
          const leftColor = bearishDeg > 0 ? "#ef4444" : neutralDeg > 0 ? "#475569" : "#22c55e";
          const rightColor = bullishDeg > 0 ? "#22c55e" : neutralDeg > 0 ? "#475569" : "#ef4444";
          return (
            <>
              <circle cx={left.x} cy={left.y} r={7} fill={leftColor} opacity={0.8} />
              <circle cx={right.x} cy={right.y} r={7} fill={rightColor} opacity={0.8} />
            </>
          );
        })()}

        {/* Minor ticks */}
        {minorTicks.map((tick) => {
          if (majorTicks.includes(tick)) return null;
          const angle = 180 - (tick / 100) * 180;
          const o = polar(cx, cy, R + 15, angle);
          const i = polar(cx, cy, R + 11, angle);
          return (
            <line key={`m${tick}`} x1={i.x} y1={i.y} x2={o.x} y2={o.y}
              stroke="white" strokeWidth={0.6} opacity={0.12} />
          );
        })}

        {/* Major ticks */}
        {majorTicks.map((tick) => {
          const angle = 180 - (tick / 100) * 180;
          const o = polar(cx, cy, R + 18, angle);
          const i = polar(cx, cy, R + 11, angle);
          return (
            <line key={`M${tick}`} x1={i.x} y1={i.y} x2={o.x} y2={o.y}
              stroke="white" strokeWidth={1.2} opacity={0.25} />
          );
        })}

        {/* Percentage on each arc segment */}
        {bearishDeg > 15 && (() => {
          const mid = bearFrom - bearishDeg / 2;
          const p = polar(cx, cy, R + 26, mid);
          return (
            <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
              fill="#ef4444" fontSize={10} fontWeight="600" opacity={0.8}>
              {bearish}%
            </text>
          );
        })()}
        {neutralDeg > 15 && (() => {
          const mid = neutFrom - neutralDeg / 2;
          const p = polar(cx, cy, R + 26, mid);
          return (
            <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
              fill="#94a3b8" fontSize={9} fontWeight="500" opacity={0.6}>
              {neutral}%
            </text>
          );
        })()}
        {bullishDeg > 15 && (() => {
          const mid = bullFrom - bullishDeg / 2;
          const p = polar(cx, cy, R + 26, mid);
          return (
            <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
              fill="#22c55e" fontSize={10} fontWeight="600" opacity={0.8}>
              {bullish}%
            </text>
          );
        })()}

        {/* Labels */}
        <text x={cx - R - 6} y={cy + 18} textAnchor="middle"
          fill="#ef4444" fontSize={9} opacity={0.5}>看空</text>
        <text x={cx + R + 6} y={cy + 18} textAnchor="middle"
          fill="#22c55e" fontSize={9} opacity={0.5}>看多</text>

        {/* Score dot on arc */}
        {(() => {
          const p = polar(cx, cy, R, needleAngle);
          return (
            <circle cx={p.x} cy={p.y} r={3.5} fill={scoreColor}>
              <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
            </circle>
          );
        })()}

        {/* Needle */}
        <g filter="url(#ng)">
          <polygon
            points={`${tip.x},${tip.y} ${base1.x},${base1.y} ${tail.x},${tail.y} ${base2.x},${base2.y}`}
            fill={scoreColor}
            opacity={0.85}
          />
        </g>

        {/* Center hub */}
        <g filter="url(#hs)">
          <circle cx={cx} cy={cy} r={12} fill="hsl(220, 15%, 14%)" />
          <circle cx={cx} cy={cy} r={8} fill="hsl(220, 15%, 20%)" />
          <circle cx={cx} cy={cy} r={4.5} fill={scoreColor} opacity={0.7} />
          <circle cx={cx} cy={cy} r={2} fill="hsl(220, 15%, 8%)" />
        </g>

        {/* Score text */}
        <text x={cx} y={cy - 35} textAnchor="middle"
          fill={scoreColor} fontSize={30} fontWeight="800"
          fontFamily="ui-monospace, monospace">
          {data.score}
        </text>
        <text x={cx} y={cy - 19} textAnchor="middle"
          fill="white" fontSize={11} fontWeight="500" opacity={0.5}>
          {data.direction}
        </text>
      </svg>

      {/* Distribution bar */}
      <div className="mt-0 w-full max-w-[260px]">
        <div className="flex h-1.5 overflow-hidden rounded-full">
          <div className="bg-destructive transition-all duration-500"
            style={{ width: `${bearish}%` }} />
          <div className="bg-muted-foreground/30 transition-all duration-500"
            style={{ width: `${neutral}%` }} />
          <div className="bg-success transition-all duration-500"
            style={{ width: `${bullish}%` }} />
        </div>

        <div className="mt-2 flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-destructive" />
            <span className="text-muted-foreground">看空</span>
            <span className="font-mono font-semibold text-destructive">{bearish}%</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
            <span className="text-muted-foreground">中性</span>
            <span className="font-mono text-muted-foreground">{neutral}%</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            <span className="text-muted-foreground">看多</span>
            <span className="font-mono font-semibold text-success">{bullish}%</span>
          </span>
        </div>
      </div>

      {/* Delta */}
      <div className={cn(
        "mt-2 flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px]",
        data.scoreDelta > 0 ? "border-success/20 bg-success/5"
          : data.scoreDelta < 0 ? "border-destructive/20 bg-destructive/5"
          : "border-white/[0.06] bg-white/[0.02]",
        deltaColor
      )}>
        <DeltaIcon className="h-2.5 w-2.5" />
        <span className="font-mono">
          较昨日 {data.scoreDelta > 0 ? "+" : ""}{data.scoreDelta}
        </span>
      </div>
    </div>
  );
}
