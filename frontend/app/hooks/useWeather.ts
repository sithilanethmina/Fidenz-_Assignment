"use client";

import { useState, useEffect, useCallback } from "react";
import { WeatherData, WeatherDashboardState } from "../types/weather";
import { WeatherService } from "../services/weatherService";

export function useWeather() {
  const [state, setState] = useState<WeatherDashboardState>({
    data: [],
    loading: true,
    error: null,
    lastUpdated: null,
  });

  const weatherService = WeatherService.getInstance();

  const fetchWeather = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) {
          setState((prev) => ({ ...prev, loading: true, error: null }));
        }

        const data = await weatherService.fetchWeatherData();

        setState({
          data,
          loading: false,
          error: null,
          lastUpdated: new Date(),
        });
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Failed to fetch weather data";

        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    },
    [weatherService]
  );

  const refreshWeather = useCallback(() => {
    weatherService.clearCache();
    fetchWeather(true);
  }, [weatherService, fetchWeather]);

  const retryFetch = useCallback(() => {
    fetchWeather(true);
  }, [fetchWeather]);

  useEffect(() => {
    fetchWeather(true);
  }, [fetchWeather]);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchWeather(false); // Silent refresh
    }, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, [fetchWeather]);

  return {
    ...state,
    refreshWeather,
    retryFetch,
  };
}
