"use client";
import Image from "next/image";
import { WeatherCardProps, WeatherData } from "../types/weather";

const formatTime = (isoString: string | null): string => {
  if (!isoString) return "--:--";
  return new Date(isoString).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const formatDate = (isoString: string | null): string => {
  if (!isoString) return "";
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

export default function WeatherCard({
  weather,
  onClick,
}: WeatherCardProps & {
  onClick?: (weather: WeatherData) => void;
}) {
  // Get current time for display
  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const currentDate = formatDate(new Date().toISOString());

  return (
    <div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-[#1e293b] text-white overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-200"
      onClick={() => onClick?.(weather)}
    >
      {/* Top Section */}
      <div className="bg-gradient-to-r from-sky-500 to-sky-400 p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
        <div className="flex justify-between items-start gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="text-sm sm:text-lg font-semibold truncate">
              {weather.name}, {weather.country}
            </h2>
            <p className="text-xs sm:text-sm opacity-80 whitespace-nowrap">
              {currentTime}, {currentDate}
            </p>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold whitespace-nowrap">
            {weather.temperature.current.toFixed(0)}°C
          </h1>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Image
              src={`https://openweathermap.org/img/wn/${weather.weather.icon}@2x.png`}
              alt={weather.weather.description}
              width={40}
              height={40}
            />
            <p className="capitalize text-xs sm:text-sm md:text-base truncate">
              {weather.weather.description}
            </p>
          </div>
          <div className="flex flex-col text-xs sm:text-sm opacity-80 text-right">
            <span className="whitespace-nowrap">
              Min: {weather.temperature.min.toFixed(0)}°C
            </span>
            <span className="whitespace-nowrap">
              Max: {weather.temperature.max.toFixed(0)}°C
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 sm:p-6">
        {/* Mobile Layout - Stacked */}
        <div className="block sm:hidden space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs whitespace-nowrap">
              Pressure: {weather.atmospheric.pressure}hPa
            </span>
            <span className="text-xs whitespace-nowrap">
              Humidity: {weather.atmospheric.humidity}%
            </span>
          </div>
          {weather.visibility && (
            <div className="text-xs whitespace-nowrap text-center">
              Visibility: {(weather.visibility / 1000).toFixed(1)} km
            </div>
          )}
          <div className="flex items-center justify-center gap-2">
            <div
              className="transform"
              style={{ rotate: `${weather.wind.direction}deg` }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v18m0 0l-6-6m6 6l6-6"
                />
              </svg>
            </div>
            <span className="text-xs whitespace-nowrap">
              {weather.wind.speed.toFixed(1)} m/s {weather.wind.direction}°
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs whitespace-nowrap">
              Sunrise: {formatTime(weather.sunrise)}
            </span>
            <span className="text-xs whitespace-nowrap">
              Sunset: {formatTime(weather.sunset)}
            </span>
          </div>
        </div>

        {/* Desktop Layout - Grid */}
        <div className="hidden sm:grid grid-cols-3 items-center text-sm text-white relative">
          {/* Left column */}
          <div className="space-y-1 pr-4">
            <div className="whitespace-nowrap">
              Pressure: {weather.atmospheric.pressure}hPa
            </div>
            <div className="whitespace-nowrap">
              Humidity: {weather.atmospheric.humidity}%
            </div>
            {weather.visibility && (
              <div className="whitespace-nowrap">
                Visibility: {(weather.visibility / 1000).toFixed(1)} km
              </div>
            )}
          </div>

          {/* First custom divider */}
          <div className="absolute left-1/3 top-0 bottom-0 w-px bg-gray-500"></div>

          {/* Middle column */}
          <div className="flex flex-col items-center justify-center px-4">
            <div
              className="transform mb-1"
              style={{ rotate: `${weather.wind.direction}deg` }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v18m0 0l-6-6m6 6l6-6"
                />
              </svg>
            </div>
            <div className="whitespace-nowrap text-center text-xs">
              {weather.wind.speed.toFixed(1)} m/s {weather.wind.direction}°
            </div>
          </div>

          {/* Second custom divider */}
          <div className="absolute left-2/3 top-0 bottom-0 w-px bg-gray-500"></div>

          {/* Right column */}
          <div className="space-y-1 pl-4 text-right">
            <div className="whitespace-nowrap">
              Sunrise: {formatTime(weather.sunrise)}
            </div>
            <div className="whitespace-nowrap">
              Sunset: {formatTime(weather.sunset)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
