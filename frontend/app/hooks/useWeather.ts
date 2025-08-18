"use client";

import { useState, useEffect, useCallback } from "react";
import { WeatherDashboardState } from "../types/weather";
import { WeatherService } from "../services/weatherService";
import { useAuth0Token } from "./useAuth0Token";

export function useWeather() {
  const [state, setState] = useState<WeatherDashboardState>({
    data: [],
    loading: true,
    error: null,
    lastUpdated: null,
  });

  const { accessToken, tokenLoading, tokenError, isAuthenticated } =
    useAuth0Token();
  const weatherService = WeatherService.getInstance();

  const fetchWeather = useCallback(
    async (showLoading = true) => {
      // If still loading auth or token, don't do anything
      if (tokenLoading) {
        return;
      }

      if (!isAuthenticated || !accessToken) {
        // Auth is complete but no valid authentication
        setState((prev) => ({
          ...prev,
          loading: false,
          error: tokenError || "Not authenticated",
        }));
        return;
      }

      try {
        if (showLoading) {
          setState((prev) => ({ ...prev, loading: true, error: null }));
        }

        const data = await weatherService.fetchWeatherData(accessToken);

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
    [weatherService, accessToken, isAuthenticated, tokenError, tokenLoading],
  );

  const refreshWeather = useCallback(() => {
    weatherService.clearCache();
    fetchWeather(true);
  }, [weatherService, fetchWeather]);

  const retryFetch = useCallback(() => {
    fetchWeather(true);
  }, [fetchWeather]);

  useEffect(() => {
    if (!tokenLoading) {
      fetchWeather(true);
    }
  }, [fetchWeather, tokenLoading]);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    const interval = setInterval(
      () => {
        fetchWeather(false); // Silent refresh
      },
      10 * 60 * 1000,
    );

    return () => clearInterval(interval);
  }, [fetchWeather]);

  return {
    ...state,
    refreshWeather,
    retryFetch,
    tokenLoading,
  };
}
