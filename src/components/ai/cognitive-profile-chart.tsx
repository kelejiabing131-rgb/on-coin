"use client";

import { useState } from "react";
import { CognitiveProfile } from "@/types";
import { cn } from "@/lib/utils";

interface CognitiveProfileChartProps {
  profile: CognitiveProfile;
  size?: number;
}

const dimensionInfo: Record<string, { label: string; description: string; example: string }> = {
  logic: {
    label: "逻辑",
    description: "你做交易决策时的理性分析能力。高分代表你倾向于用数据和推理做判断，而非直觉。",
    example: "例：看到 BTC 跌 5%，你会先分析支撑位和成交量，而不是恐慌抛售。",
  },
  emotion: {
    label: "情绪",
    description: "你的交易行为受情绪影响的程度。分数越高代表情绪化交易越多，需要注意控制。",
    example: "例：FOMO 追高、恐慌割肉、因为亏损而加仓报复性交易。",
  },
  macro: {
    label: "宏观",
    description: "你对宏观经济和政策面的关注程度。高分说明你会将全球经济形势纳入交易决策。",
    example: "例：关注美联储利率决议、CPI 数据、非农就业对加密市场的影响。",
  },
  technical: {
    label: "技术",
    description: "你运用技术分析工具的能力。高分代表你熟练使用 K线形态、指标和图表做判断。",
    example: "例：通过 RSI 超买超卖、MACD 金叉死叉、支撑阻力位来决定买卖时机。",
  },
  contrarian: {
    label: "逆向",
    description: "你逆势思考的能力。高分意味着你善于在市场一片看涨时保持冷静，思考反面论据。",
    example: "例：当所有人喊牛市时，你会思考「如果错了会怎样」并做好风控。",
  },
  momentum: {
    label: "趋势",
    description: "你跟随市场趋势交易的倾向。高分说明你擅长识别并跟随趋势，而非抄底摸顶。",
    example: "例：BTC 突破关键阻力位时顺势做多，而不是在下跌中抄底。",
  },
};

export function CognitiveProfileChart({ profile, size = 280 }: CognitiveProfileChartProps) {
  const [hoveredDimension, setHoveredDimension] = useState<string | null>(null);

  const dimensions = [
    { key: "logic", angle: 0 },
    { key: "emotion", angle: 60 },
    { key: "macro", angle: 120 },
    { key: "technical", angle: 180 },
    { key: "contrarian", angle: 240 },
    { key: "momentum", angle: 300 },
  ];

  const center = size / 2;
  const radius = size / 2 - 40;

  const getPoint = (angle: number, value: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    const r = (value / 100) * radius;
    return { x: center + r * Math.cos(rad), y: center + r * Math.sin(rad) };
  };

  const currentPoints = dimensions
    .map((d) => {
      const val = profile.dimensions[d.key as keyof typeof profile.dimensions];
      return getPoint(d.angle, val);
    })
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

  const prevPoints = profile.previousWeek
    ? dimensions
        .map((d) => {
          const val = profile.previousWeek![d.key as keyof typeof profile.previousWeek];
          return getPoint(d.angle, val);
        })
        .map((p) => `${p.x},${p.y}`)
        .join(" ")
    : null;

  const hoveredInfo = hoveredDimension ? dimensionInfo[hoveredDimension] : null;
  const hoveredValue = hoveredDimension
    ? profile.dimensions[hoveredDimension as keyof typeof profile.dimensions]
    : null;
  const hoveredPrev = hoveredDimension && profile.previousWeek
    ? profile.previousWeek[hoveredDimension as keyof typeof profile.previousWeek]
    : null;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid rings */}
        {[20, 40, 60, 80, 100].map((level) => (
          <polygon
            key={level}
            points={dimensions
              .map((d) => getPoint(d.angle, level))
              .map((p) => `${p.x},${p.y}`)
              .join(" ")}
            fill="none"
            stroke="white"
            strokeOpacity={level === 100 ? 0.1 : 0.05}
            strokeWidth={1}
          />
        ))}

        {/* Axis lines */}
        {dimensions.map((d) => {
          const end = getPoint(d.angle, 100);
          return (
            <line
              key={d.key}
              x1={center}
              y1={center}
              x2={end.x}
              y2={end.y}
              stroke="white"
              strokeOpacity={hoveredDimension === d.key ? 0.2 : 0.05}
              strokeWidth={hoveredDimension === d.key ? 2 : 1}
            />
          );
        })}

        {/* Previous week area */}
        {prevPoints && (
          <polygon
            points={prevPoints}
            fill="hsl(270, 60%, 60%)"
            fillOpacity={0.05}
            stroke="hsl(270, 60%, 60%)"
            strokeOpacity={0.3}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        )}

        {/* Current week area */}
        <polygon
          points={currentPoints}
          fill="hsl(180, 100%, 70%)"
          fillOpacity={0.1}
          stroke="hsl(180, 100%, 70%)"
          strokeOpacity={0.6}
          strokeWidth={2}
        />

        {/* Data points + hover targets */}
        {dimensions.map((d) => {
          const val = profile.dimensions[d.key as keyof typeof profile.dimensions];
          const point = getPoint(d.angle, val);
          const isHovered = hoveredDimension === d.key;
          return (
            <g key={d.key}>
              <circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? 6 : 4}
                fill="hsl(180, 100%, 70%)"
                fillOpacity={isHovered ? 1 : 0.8}
                stroke="hsl(180, 100%, 70%)"
                strokeWidth={isHovered ? 3 : 2}
                strokeOpacity={isHovered ? 0.5 : 0.3}
                style={{ transition: "all 0.15s ease" }}
              />
            </g>
          );
        })}

        {/* Labels (clickable/hoverable) */}
        {dimensions.map((d) => {
          const val = profile.dimensions[d.key as keyof typeof profile.dimensions];
          const info = dimensionInfo[d.key];
          const labelPoint = getPoint(d.angle, 120);
          const isHovered = hoveredDimension === d.key;
          return (
            <text
              key={`label-${d.key}`}
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isHovered ? "hsl(180, 100%, 70%)" : "white"}
              fillOpacity={isHovered ? 1 : 0.5}
              fontSize={isHovered ? 12 : 11}
              fontFamily="Inter, sans-serif"
              fontWeight={isHovered ? 600 : 400}
              style={{ cursor: "pointer", transition: "all 0.15s ease" }}
              onMouseEnter={() => setHoveredDimension(d.key)}
              onMouseLeave={() => setHoveredDimension(null)}
            >
              {info.label} {val}
            </text>
          );
        })}

        {/* Invisible larger hover targets for easier interaction */}
        {dimensions.map((d) => {
          const labelPoint = getPoint(d.angle, 120);
          return (
            <rect
              key={`target-${d.key}`}
              x={labelPoint.x - 30}
              y={labelPoint.y - 12}
              width={60}
              height={24}
              fill="transparent"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredDimension(d.key)}
              onMouseLeave={() => setHoveredDimension(null)}
            />
          );
        })}
      </svg>

      {/* Legend */}
      <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-full bg-ai/60" />
          本周
        </span>
        {profile.previousWeek && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-full border border-secondary/30 bg-secondary/10" style={{ borderStyle: "dashed" }} />
            上周
          </span>
        )}
      </div>

      {/* Hover Tooltip - 维度详细解释 */}
      <div
        className={cn(
          "mt-4 w-full overflow-hidden rounded-xl border transition-all duration-200",
          hoveredInfo
            ? "max-h-60 border-ai/15 bg-ai/5 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        )}
      >
        {hoveredInfo && (
          <div className="p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-ai">{hoveredInfo.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">{hoveredValue}</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
                {hoveredPrev !== null && hoveredValue !== null && (
                  <span className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                    hoveredValue > hoveredPrev
                      ? "bg-success/10 text-success"
                      : hoveredValue < hoveredPrev
                      ? "bg-destructive/10 text-destructive"
                      : "bg-muted/10 text-muted-foreground"
                  )}>
                    {hoveredValue > hoveredPrev ? "↑" : hoveredValue < hoveredPrev ? "↓" : "→"}{" "}
                    较上周 {Math.abs(hoveredValue - hoveredPrev)}
                  </span>
                )}
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{hoveredInfo.description}</p>
            <p className="mt-2 rounded-lg bg-white/[0.03] p-2 text-[11px] leading-relaxed text-muted-foreground/70">
              {hoveredInfo.example}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
