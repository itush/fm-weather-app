import type { WeatherStat } from "../types";

export interface StatsGridProps {
  stats: WeatherStat[];
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-[var(--weather-radius-md)] bg-[var(--weather-panel)] p-4 shadow-[var(--weather-shadow-soft)]"
        >
          <p className="text-xl text-[var(--weather-muted)]">{stat.label}</p>
          <p className="mt-3 text-5xl font-medium text-[var(--weather-text)]">
            {stat.value}
          </p>
        </article>
      ))}
    </section>
  );
}

