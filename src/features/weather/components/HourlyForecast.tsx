import { ChevronDown } from "lucide-react";
import type { HourlyForecastItem } from "../types";
import { WeatherIcon } from "./WeatherIcon";

export interface HourlyForecastProps {
  dayLabel: string;
  items: HourlyForecastItem[];
}

export function HourlyForecast({ dayLabel, items }: HourlyForecastProps) {
  return (
    <section className="rounded-[var(--weather-radius-lg)] bg-[var(--weather-panel)] p-4 shadow-[var(--weather-shadow-soft)]">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-4xl font-semibold text-[var(--weather-text)]">
          Hourly forecast
        </h3>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-[var(--weather-radius-sm)] bg-[var(--weather-card)] px-3 py-2 text-lg text-[var(--weather-text)]"
        >
          {dayLabel}
          <ChevronDown size={16} className="text-[var(--weather-muted)]" />
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <article
            key={item.time}
            className="flex items-center justify-between rounded-[var(--weather-radius-sm)] bg-[var(--weather-card)] px-3 py-3"
          >
            <div className="flex items-center gap-3">
              <WeatherIcon
                condition={item.condition}
                className="text-[var(--weather-icon)]"
              />
              <p className="text-4xl font-medium text-[var(--weather-text)]">
                {item.time}
              </p>
            </div>
            <p className="text-3xl text-[var(--weather-text)]">
              {item.temperature}°
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

