
import {
  CurrentWeatherCard,
  DailyForecast,
  HeroPrompt,
  HourlyForecast,
  mockWeather,
  SearchPanel,
  StatsGrid,
  WeatherHeader,
} from "@/features/weather";

export default function Home() {
  return (
    <main className="min-h-screen bg-(--weather-bg) px-4 py-4 md:px-8 md:py-8">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 md:max-w-2xl lg:max-w-4xl">
        <WeatherHeader />
        <HeroPrompt />
        <SearchPanel />
        <CurrentWeatherCard data={mockWeather.current} />
        <StatsGrid stats={mockWeather.stats} />
        <DailyForecast items={mockWeather.daily} />
        <HourlyForecast
          dayLabel={mockWeather.hourlyDayLabel}
          items={mockWeather.hourly}
        />
      </div>
    </main>
  );
}
