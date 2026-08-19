"use client";

import { useTranslation } from "@/lib/i18n";

interface CalendarProps {
  postsByDay: Record<number, number>;
}

export default function MiniCalendar({ postsByDay }: CalendarProps) {
  const { t } = useTranslation();
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const cells: (number | null)[] = [];
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="card">
      <h3 className="font-semibold mb-4">{t.dashboard.calendar}</h3>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {days.map((d) => (
          <div key={d} className="py-2 font-mono" style={{ color: "var(--text-muted)" }}>{d}</div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={`e${i}`} />;
          const count = postsByDay[day] || 0;
          const isToday = day === today;
          let bg = "transparent";
          let color = "var(--text-secondary)";
          if (count >= 3) { bg = "rgba(34, 197, 94, 0.25)"; color = "#22c55e"; }
          else if (count > 0) { bg = "rgba(250, 204, 21, 0.2)"; color = "#facc15"; }
          return (
            <div
              key={day}
              className="aspect-square flex items-center justify-center rounded-lg font-medium transition-colors"
              style={{
                background: bg,
                color,
                border: isToday ? "1px solid var(--accent)" : "1px solid transparent",
                fontWeight: isToday ? 700 : 400,
              }}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div className="flex gap-4 mt-4 text-xs" style={{ color: "var(--text-muted)" }}>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded" style={{ background: "rgba(34, 197, 94, 0.25)" }} />
          {t.dashboard.posted}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded" style={{ background: "rgba(250, 204, 21, 0.2)" }} />
          {t.dashboard.generated}
        </span>
      </div>
    </div>
  );
}
