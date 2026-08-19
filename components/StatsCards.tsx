"use client";

import { useTranslation } from "@/lib/i18n";

interface StatsProps {
  totalPosts: number;
  toPost: number;
  streak: number;
  likes: number;
}

export default function StatsCards({ totalPosts, toPost, streak, likes }: StatsProps) {
  const { t } = useTranslation();

  const stats = [
    { label: t.dashboard.totalPosts, value: totalPosts, icon: "📊", color: "#7c5cfc" },
    { label: t.dashboard.toPost, value: toPost, icon: "📝", color: "#4c9aff" },
    { label: t.dashboard.streak, value: streak, icon: "🔥", color: "#ff6b9d" },
    { label: t.dashboard.likes, value: likes, icon: "⭐", color: "#22c55e" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((s, i) => (
        <div key={i} className="card text-center !p-5">
          <div className="text-2xl mb-2">{s.icon}</div>
          <div className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
