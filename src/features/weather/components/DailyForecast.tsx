import type { DailyForecastItem } from "../types";
import { WeatherIcon } from "./WeatherIcon";

export interface DailyForecastProps {
  items: DailyForecastItem[];
}

export function DailyForecast({ items }: DailyForecastProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-4xl font-semibold text-[var(--weather-text)]">
        Daily forecast
      </h3>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {items.map((item) => (
          <article
            key={item.day}
            className="flex min-h-44 flex-col items-center rounded-[var(--weather-radius-md)] bg-[var(--weather-panel)] p-3 shadow-[var(--weather-shadow-soft)]"
          >
            <p className="text-3xl font-medium text-[var(--weather-text)]">
              {item.day}
            </p>
            <div className="my-4">
              <WeatherIcon
                condition={item.condition}
                size={30}
                className="text-[var(--weather-icon)]"
              />
            </div>
            <div className="mt-auto flex w-full justify-between text-xl">
              <span className="text-[var(--weather-text)]">{item.high}°</span>
              <span className="text-[var(--weather-muted)]">{item.low}°</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

