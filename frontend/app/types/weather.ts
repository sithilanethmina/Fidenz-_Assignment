export interface WeatherData {
  id: number;
  name: string;
  country: string;
  coordinates: {
    lat: number;
    lon: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
    id: number;
  };
  temperature: {
    current: number;
    feelsLike: number;
    min: number;
    max: number;
  };
  atmospheric: {
    pressure: number;
    humidity: number;
    seaLevel: number | null;
    groundLevel: number | null;
  };
  wind: {
    speed: number;
    direction: number;
    gust: number | null;
  };
  clouds: {
    coverage: number;
  };
  visibility: number | null;
  sunrise: string | null;
  sunset: string | null;
  timezone: number;
  lastUpdated: string;
  source: string;
}

export interface WeatherApiResponse {
  data?: WeatherData[];
  error?: string;
  details?: string;
}

export interface WeatherCardProps {
  weather: WeatherData;
  index: number;
}

export interface WeatherDashboardState {
  data: WeatherData[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}
