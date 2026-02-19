import type { CurrentWeather } from "../types";
import { WeatherIcon } from "./WeatherIcon";

export interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  return (
    <section className="weather-hero-card relative overflow-hidden rounded-[var(--weather-radius-lg)] p-6 text-[var(--weather-text)] shadow-[var(--weather-shadow-hero)]">
      <div className="relative z-10">
        <h2 className="text-center text-5xl font-semibold">{data.location}</h2>
        <p className="mt-2 text-center text-xl text-[var(--weather-muted)]">
          {data.dateLabel}
        </p>

        <div className="mt-6 flex items-end justify-between">
          <div className="rounded-full bg-white/10 p-3">
            <WeatherIcon
              condition={data.condition}
              size={56}
              className="text-yellow-200"
            />
          </div>
          <p className="text-9xl leading-none font-semibold">{data.temperature}°</p>
        </div>
      </div>
    </section>
  );
}

