import { ChevronDown, Settings, SunMedium } from "lucide-react";

export function WeatherHeader() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-orange-300/20 p-1 text-orange-300">
          <SunMedium size={18} />
        </span>
        <p className="text-base font-semibold text-[var(--weather-text)]">
          Weather Now
        </p>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-[var(--weather-radius-sm)] bg-[var(--weather-panel)] px-3 py-2 text-sm font-medium text-[var(--weather-text)]"
      >
        <Settings size={15} className="text-[var(--weather-muted)]" />
        <span>Units</span>
        <ChevronDown size={15} className="text-[var(--weather-muted)]" />
      </button>
    </header>
  );
}

