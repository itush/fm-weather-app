import type { WeatherScreenData } from "../types";

export const mockWeather: WeatherScreenData = {
  unitSystem: "imperial",
  current: {
    location: "Berlin, Germany",
    dateLabel: "Tuesday, Aug 5, 2025",
    temperature: 68,
    condition: "sunny",
  },
  stats: [
    { label: "Feels Like", value: "64°" },
    { label: "Humidity", value: "46%" },
    { label: "Wind", value: "9 mph" },
    { label: "Precipitation", value: "0 in" },
  ],
  daily: [
    { day: "Tue", condition: "rain", high: 68, low: 57 },
    { day: "Wed", condition: "rain", high: 70, low: 59 },
    { day: "Thu", condition: "sunny", high: 75, low: 57 },
    { day: "Fri", condition: "partlyCloudy", high: 77, low: 55 },
    { day: "Sat", condition: "storm", high: 70, low: 59 },
    { day: "Sun", condition: "rain", high: 77, low: 61 },
    { day: "Mon", condition: "fog", high: 75, low: 59 },
  ],
  hourlyDayLabel: "Tuesday",
  hourly: [
    { time: "3 PM", condition: "cloudy", temperature: 68 },
    { time: "4 PM", condition: "partlyCloudy", temperature: 68 },
    { time: "5 PM", condition: "sunny", temperature: 68 },
    { time: "6 PM", condition: "cloudy", temperature: 66 },
    { time: "7 PM", condition: "rain", temperature: 66 },
    { time: "8 PM", condition: "fog", temperature: 64 },
    { time: "9 PM", condition: "rain", temperature: 63 },
    { time: "10 PM", condition: "cloudy", temperature: 63 },
  ],
};

