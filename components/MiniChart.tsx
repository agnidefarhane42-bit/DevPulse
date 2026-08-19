"use client";

import { useTranslation } from "@/lib/i18n";

interface MiniChartProps {
  data: number[];
}

export default function MiniChart({ data }: MiniChartProps) {
  const { t } = useTranslation();
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const max = Math.max(...data, 1);

  return (
    <div className="card">
      <h3 className="font-semibold mb-4">{t.dashboard.performance}</h3>
      <div className="flex items-end gap-2 h-32">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-md transition-all duration-500"
              style={{
                height: `${(val / max) * 100}%`,
                minHeight: val > 0 ? 4 : 0,
                background: val > 0 ? "var(--gradient)" : "var(--border)",
              }}
            />
            <span className="text-[10px] font-mono" style={{ color: "var(--text-muted)" }}>{days[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
