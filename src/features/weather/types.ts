export type UnitSystem = "metric" | "imperial";

export type WeatherCondition =
  | "sunny"
  | "partlyCloudy"
  | "cloudy"
  | "rain"
  | "storm"
  | "fog";

export interface CurrentWeather {
  location: string;
  dateLabel: string;
  temperature: number;
  condition: WeatherCondition;
}

export interface WeatherStat {
  label: string;
  value: string;
}

export interface DailyForecastItem {
  day: string;
  condition: WeatherCondition;
  high: number;
  low: number;
}

export interface HourlyForecastItem {
  time: string;
  condition: WeatherCondition;
  temperature: number;
}

export interface WeatherScreenData {
  unitSystem: UnitSystem;
  current: CurrentWeather;
  stats: WeatherStat[];
  daily: DailyForecastItem[];
  hourlyDayLabel: string;
  hourly: HourlyForecastItem[];
}

