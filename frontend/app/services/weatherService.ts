import { WeatherApiResponse, WeatherData } from "../types/weather";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export class WeatherService {
  private static instance: WeatherService;
  private cache: { data: WeatherData[]; timestamp: number } | null = null;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  public static getInstance(): WeatherService {
    if (!WeatherService.instance) {
      WeatherService.instance = new WeatherService();
    }
    return WeatherService.instance;
  }

  private isCacheValid(): boolean {
    if (!this.cache) return false;
    return Date.now() - this.cache.timestamp < this.CACHE_DURATION;
  }

  public async fetchWeatherData(accessToken: string): Promise<WeatherData[]> {
    // Return cached data if valid
    if (this.isCacheValid() && this.cache) {
      return this.cache.data;
    }

    try {
      // Direct backend call
      const response = await fetch(`${API_BASE_URL}/api/weather`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-cache",
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      const data: WeatherData[] = await response.json();

      // Validate response structure
      if (!Array.isArray(data)) {
        throw new Error("Invalid response format: expected array");
      }

      // Validate each weather item
      data.forEach((item, index) => {
        if (
          !item.name ||
          !item.temperature ||
          typeof item.temperature.current !== "number" ||
          !item.weather?.description
        ) {
          throw new Error(`Invalid weather data at index ${index}`);
        }
      });

      // Update cache
      this.cache = {
        data,
        timestamp: Date.now(),
      };

      return data;
    } catch (error) {
      console.error("Weather service error:", error);
      throw error instanceof Error
        ? error
        : new Error("Unknown error occurred while fetching weather data");
    }
  }

  public clearCache(): void {
    this.cache = null;
  }
}
