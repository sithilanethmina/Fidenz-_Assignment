export const API_ENDPOINTS = {
  WEATHER: `${process.env.NEXT_PUBLIC_API_URL}/api/weather`,
  AUTH_TOKEN: "/api/auth/token",
} as const;

export const CACHE_DURATION = {
  WEATHER: 5 * 60 * 1000, // 5 minutes
} as const;

export const REFRESH_INTERVALS = {
  AUTO_REFRESH: 10 * 60 * 1000, // 10 minutes
} as const;

export const WEATHER_ICONS = {
  CLEAR: "☀️",
  CLOUDS: "☁️",
  RAIN: "🌧️",
  SNOW: "❄️",
  MIST: "🌫️",
  THUNDER: "⛈️",
  DEFAULT: "🌤️",
} as const;

export const TEMPERATURE_THRESHOLDS = {
  HOT: 30,
  WARM: 20,
  MILD: 10,
  COLD: 0,
} as const;
