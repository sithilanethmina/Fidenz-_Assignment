"use client";

import { useState } from "react";
import { useWeather } from "../hooks/useWeather";
import WeatherCard from "./WeatherCard";
import ErrorBoundary from "./ErrorBoundary";
import WeatherLoader from "../loaders/loader";
import CityWeatherDetail from "./CityWeatherDetail";
import { WeatherData } from "../types/weather";

function WeatherDashboardContent() {
  const { data, loading, error, lastUpdated, refreshWeather, retryFetch } =
    useWeather();
  const [searchCity, setSearchCity] = useState("");
  const [selectedCity, setSelectedCity] = useState<WeatherData | null>(null);

  const formatLastUpdated = (date: Date | null): string => {
    if (!date) return "Never";
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  };

  const handleAddCity = () => {
    if (searchCity.trim()) {
      // This would typically call your weather API to add a new city
      console.log("Adding city:", searchCity);
      setSearchCity("");
    }
  };

  const handleCityClick = (weather: WeatherData) => {
    setSelectedCity(weather);
  };

  const handleBackToList = () => {
    setSelectedCity(null);
  };

  // Show detailed view if a city is selected
  if (selectedCity) {
    return (
      <CityWeatherDetail weather={selectedCity} onBack={handleBackToList} />
    );
  }

  if (loading && data.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
        <WeatherLoader />
      </div>
    );
  }

  if (error && data.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-slate-600/50">
          <div className="text-red-400 text-4xl mb-4">🌩️</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Weather Unavailable
          </h2>
          <p className="text-slate-300 mb-6">{error}</p>
          <button
            onClick={retryFetch}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
      <div className="relative z-10">
        {/* Header */}
        <header className="text-center py-8 px-4">
          <div className="flex items-center justify-center mb-6">
            <h1 className="text-2xl md:text-3xl font-light text-white">
              Weather App
            </h1>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-4">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Enter a city"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddCity()}
                  className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-600/50  text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
                />
              </div>
              <button
                onClick={handleAddCity}
                disabled={loading}
                className="px-6 py-3 bg-purple-500 hover:purple-700 disabled:opacity-50 text-white font-medium  transition-all duration-200 transform active:scale-95"
              >
                Add City
              </button>
            </div>
          </div>

          {/* Status info */}
          <div className="flex items-center justify-center space-x-4 text-sm text-slate-400">
            <span>Last updated: {formatLastUpdated(lastUpdated)}</span>
            <button
              onClick={refreshWeather}
              disabled={loading}
              className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              {loading ? "Updating..." : "Refresh"}
            </button>
          </div>
        </header>

        {/* Error Banner */}
        {error && data.length > 0 && (
          <div className="mx-4 mb-6 bg-yellow-900/20 backdrop-blur-sm border border-yellow-600/30 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-yellow-400 mr-3">⚠️</div>
              <div>
                <p className="text-yellow-300">
                  Failed to refresh weather data: {error}
                </p>
                <button
                  onClick={retryFetch}
                  className="text-yellow-400 hover:text-yellow-300 underline text-sm mt-1 transition-colors"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Weather Grid */}
        <main className="px-4 pb-8 mb-20 sm:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {data.map((weather, index) => (
              <WeatherCard
                key={`${weather.name}-${index}`}
                weather={weather}
                index={index}
                onClick={handleCityClick}
              />
            ))}
          </div>

          {data.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-slate-400 text-6xl mb-4">🌤️</div>
              <h3 className="text-xl font-medium text-slate-300">
                No weather data available
              </h3>
              <p className="text-slate-400 mt-2">
                Please check your connection and try again.
              </p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-slate-800/30  backdrop-blur-sm border-t border-slate-600/30 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="text-center sm:text-left">
                <p className="text-slate-300 text-sm font-medium">
                  © {new Date().getFullYear()} Fidenz Technologies
                </p>

                <p className="text-slate-400 text-xs mt-1">
                  Weather data powered by OpenWeatherMap
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
                <div className="flex items-center space-x-4 text-xs text-slate-400">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                    Live Data
                  </span>
                  <span>Auto-refresh enabled</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function WeatherDashboard() {
  return (
    <ErrorBoundary>
      <WeatherDashboardContent />
    </ErrorBoundary>
  );
}
