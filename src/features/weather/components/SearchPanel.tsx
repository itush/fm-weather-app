import { Search } from "lucide-react";

export function SearchPanel() {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3 rounded-[var(--weather-radius-md)] bg-[var(--weather-panel)] px-4 py-4 text-[var(--weather-muted)] shadow-[var(--weather-shadow-soft)]">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search for a place..."
          className="w-full bg-transparent text-xl text-[var(--weather-text)] placeholder:text-[var(--weather-muted)] focus:outline-none"
        />
      </div>

      <button
        type="button"
        className="w-full rounded-[var(--weather-radius-md)] bg-[var(--weather-primary)] px-4 py-4 text-3xl font-semibold text-[var(--weather-text)] shadow-[var(--weather-shadow-soft)]"
      >
        Search
      </button>
    </section>
  );
}

