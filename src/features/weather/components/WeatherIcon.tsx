import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
} from "lucide-react";
import type { WeatherCondition } from "../types";

export interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  className?: string;
}

export function WeatherIcon({
  condition,
  size = 22,
  className,
}: WeatherIconProps) {
  const iconProps = {
    size,
    className,
    strokeWidth: 1.9 as const,
  };

  switch (condition) {
    case "sunny":
      return <Sun {...iconProps} />;
    case "partlyCloudy":
      return <CloudSun {...iconProps} />;
    case "cloudy":
      return <Cloud {...iconProps} />;
    case "rain":
      return <CloudRain {...iconProps} />;
    case "storm":
      return <CloudLightning {...iconProps} />;
    case "fog":
      return <CloudFog {...iconProps} />;
    default:
      return <Sun {...iconProps} />;
  }
}

