"use client";

import { GlassCard } from "@/components/shared/glass-card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Flame,
  Calendar,
  Clock,
  Trophy,
  Star,
  BookOpen,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function LearningPage() {
  const totalDays = 23;
  const currentStreak = 7;
  const longestStreak = 12;
  const thisWeekHours = 8.5;

  // 模拟本月学习日历
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  // 模拟哪些天有学习记录
  const activeDays = new Set([1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24]);

  // 模拟学习活动
  const recentActivities = [
    { date: "今天", type: "直播", title: "观看 加密之王 直播「BTC 周线分析」", duration: "45 分钟", xp: 30 },
    { date: "今天", type: "答题", title: "完成 3 道答题卡", duration: "10 分钟", xp: 15 },
    { date: "昨天", type: "直播", title: "观看 DeFi大师 直播「DeFi 赛道深度剖析」", duration: "62 分钟", xp: 40 },
    { date: "昨天", type: "复盘", title: "查看直播复盘报告", duration: "8 分钟", xp: 10 },
    { date: "2天前", type: "答题", title: "完成 5 道答题卡（全部答对）", duration: "15 分钟", xp: 35 },
    { date: "2天前", type: "直播", title: "观看 宏观巨鲸 直播「美联储利率决议分析」", duration: "55 分钟", xp: 35 },
    { date: "3天前", type: "探索", title: "浏览了 4 位新 KOL 的主页", duration: "12 分钟", xp: 8 },
  ];

  // 模拟成就
  const achievements = [
    { icon: Flame, label: "连续 7 天", description: "连续学习 7 天", unlocked: true, color: "text-orange-400" },
    { icon: Trophy, label: "百题勇士", description: "累计完成 100 道答题", unlocked: true, color: "text-yellow-400" },
    { icon: Star, label: "全对之星", description: "单次答题全部正确", unlocked: true, color: "text-yellow-400" },
    { icon: BookOpen, label: "博学者", description: "观看 10 个不同 KOL 的直播", unlocked: false, color: "text-primary" },
    { icon: Target, label: "精准打击", description: "连续 5 次答题正确", unlocked: false, color: "text-success" },
    { icon: Zap, label: "闪电学徒", description: "单日学习超过 2 小时", unlocked: true, color: "text-purple-400" },
  ];

  // 模拟每周学习时长
  const weeklyHours = [
    { week: "第1周", hours: 3.2 },
    { week: "第2周", hours: 5.8 },
    { week: "第3周", hours: 7.1 },
    { week: "第4周", hours: 6.5 },
    { week: "上周", hours: 9.2 },
    { week: "本周", hours: thisWeekHours },
  ];
  const maxHours = Math.max(...weeklyHours.map((w) => w.hours));

  const activityTypeConfig: Record<string, { bg: string; text: string }> = {
    "直播": { bg: "bg-primary/10", text: "text-primary" },
    "答题": { bg: "bg-success/10", text: "text-success" },
    "复盘": { bg: "bg-secondary/10", text: "text-secondary" },
    "探索": { bg: "bg-yellow-400/10", text: "text-yellow-400" },
  };

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold">学习记录</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          追踪你的学习进度和成长轨迹，坚持学习是提高交易水平的关键
        </p>
      </div>

      {/* 核心数据 */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <GlassCard className="p-4 text-center">
          <Calendar className="mx-auto h-5 w-5 text-primary" />
          <div className="mt-2 text-2xl font-bold">{totalDays}</div>
          <div className="text-[10px] text-muted-foreground">累计学习天数</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Flame className="mx-auto h-5 w-5 text-orange-400" />
          <div className="mt-2 text-2xl font-bold">{currentStreak}</div>
          <div className="text-[10px] text-muted-foreground">当前连续天数</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Trophy className="mx-auto h-5 w-5 text-yellow-400" />
          <div className="mt-2 text-2xl font-bold">{longestStreak}</div>
          <div className="text-[10px] text-muted-foreground">最长连续天数</div>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Clock className="mx-auto h-5 w-5 text-success" />
          <div className="mt-2 text-2xl font-bold">{thisWeekHours}h</div>
          <div className="text-[10px] text-muted-foreground">本周学习时长</div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 左侧 */}
        <div className="space-y-6">
          {/* 学习日历 */}
          <GlassCard className="p-5">
            <h3 className="mb-4 font-semibold">本月学习日历</h3>
            <div className="grid grid-cols-7 gap-1 text-center">
              {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
                <div key={d} className="pb-2 text-[10px] text-muted-foreground">{d}</div>
              ))}
              {/* 填充月初空白 */}
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {/* 日期格子 */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isActive = activeDays.has(day);
                const isToday = day === today.getDate();
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg text-xs mx-auto",
                      isActive && !isToday && "bg-success/20 text-success",
                      isToday && "bg-primary text-white font-bold",
                      !isActive && !isToday && day <= today.getDate() && "text-muted-foreground/40",
                      !isActive && day > today.getDate() && "text-muted-foreground/20",
                    )}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded bg-success/20" />
                已学习
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded bg-primary" />
                今天
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded bg-white/[0.06]" />
                未学习
              </span>
            </div>
          </GlassCard>

          {/* 成就 */}
          <GlassCard className="p-5">
            <h3 className="mb-4 font-semibold">学习成就</h3>
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((a) => {
                const Icon = a.icon;
                return (
                  <div
                    key={a.label}
                    className={cn(
                      "flex flex-col items-center rounded-xl p-3 text-center transition-all",
                      a.unlocked ? "bg-white/[0.04]" : "bg-white/[0.02] opacity-40"
                    )}
                  >
                    <Icon className={cn("h-6 w-6", a.unlocked ? a.color : "text-muted-foreground")} />
                    <span className="mt-1.5 text-[10px] font-medium">{a.label}</span>
                    <span className="mt-0.5 text-[9px] text-muted-foreground">{a.description}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* 右侧 */}
        <div className="space-y-6">
          {/* 每周学习时长趋势 */}
          <GlassCard className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h3 className="font-semibold">每周学习时长</h3>
            </div>
            <div className="flex items-end gap-2" style={{ height: 120 }}>
              {weeklyHours.map((w, i) => {
                const height = (w.hours / maxHours) * 100;
                const isCurrent = i === weeklyHours.length - 1;
                return (
                  <div key={w.week} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[10px] font-mono text-muted-foreground">{w.hours}h</span>
                    <div
                      className={cn(
                        "w-full rounded-t transition-all",
                        isCurrent ? "bg-primary" : "bg-primary/30"
                      )}
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[9px] text-muted-foreground">{w.week}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* 最近学习活动 */}
          <GlassCard className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-ai" />
              <h3 className="font-semibold">最近学习活动</h3>
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity, i) => {
                const config = activityTypeConfig[activity.type] || { bg: "bg-white/[0.06]", text: "text-muted-foreground" };
                return (
                  <div key={i} className="flex items-start gap-3 rounded-lg bg-white/[0.02] p-3">
                    <span className={cn("mt-0.5 rounded-md px-1.5 py-0.5 text-[9px] font-medium", config.bg, config.text)}>
                      {activity.type}
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-medium">{activity.title}</p>
                      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                        <span>{activity.date}</span>
                        <span>{activity.duration}</span>
                        <span className="text-yellow-400">+{activity.xp} XP</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* AI 建议 */}
          <GlassCard className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ai" />
              <h3 className="font-semibold">AI 学习建议</h3>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg bg-ai/5 p-3 text-xs leading-relaxed text-muted-foreground">
                你的学习习惯非常好，连续 7 天保持学习！你主要通过观看直播来学习，
                建议增加更多答题卡练习来巩固知识。根据你的认知画像，
                <span className="font-medium text-ai">技术分析</span>和<span className="font-medium text-ai">宏观理解</span>
                是你目前最需要提升的方向。
              </div>
              <div className="rounded-lg bg-white/[0.03] p-3">
                <p className="mb-2 text-[10px] font-medium text-ai">推荐今日学习内容：</p>
                <div className="space-y-1.5">
                  {[
                    "宏观巨鲸 今晚 20:00 直播「非农数据对 BTC 的影响」",
                    "完成 3 道关于 K 线形态的答题卡",
                    "回顾昨日 DeFi大师 的直播复盘报告",
                  ].map((rec, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-ai" />
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
