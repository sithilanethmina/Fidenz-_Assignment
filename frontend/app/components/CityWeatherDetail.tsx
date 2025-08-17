"use client";
import { useEffect } from "react";
import { WeatherData } from "../types/weather";
import { ArrowLeft, Cloud, Sun, CloudRain, CloudSnow, Zap } from "lucide-react";
import Footer from "./Footer";

interface CityWeatherDetailProps {
  weather: WeatherData;
  onBack: () => void;
}

const getWeatherIcon = (weather: any, size: number = 64) => {
  const desc = weather.description.toLowerCase();
  const iconClass = `w-${size / 4} h-${size / 4} text-white`;

  if (desc.includes("clear")) return <Sun className={iconClass} />;
  if (desc.includes("cloud")) return <Cloud className={iconClass} />;
  if (desc.includes("rain")) return <CloudRain className={iconClass} />;
  if (desc.includes("snow")) return <CloudSnow className={iconClass} />;
  if (desc.includes("thunder")) return <Zap className={iconClass} />;
  return <Cloud className={iconClass} />;
};

const formatTime = (isoString: string | null): string => {
  if (!isoString) return "--:--";
  return new Date(isoString).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const formatDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
};

export default function CityWeatherDetail({
  weather,
  onBack,
}: CityWeatherDetailProps) {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const currentDate = formatDate(new Date());

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-2xl">
            {/* Main Weather Card */}
            <div className="bg-slate-800/30 backdrop-blur-sm shadow-2xl border border-slate-600/30 overflow-hidden">
              {/* Top Section - Blue Gradient */}
              <div className="bg-gradient-to-r from-sky-500 to-sky-400 p-8 text-center relative">
                {/* Back Button */}
                <button
                  onClick={onBack}
                  className="absolute top-4 left-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>

                {/* City and Country */}
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {weather.name}, {weather.country}
                </h1>

                {/* Time and Date */}
                <p className="text-white/80 text-lg mb-8">
                  {currentTime}, {currentDate}
                </p>

                {/* Main Weather Display */}
                <div className="flex items-center justify-center gap-8 mb-6">
                  {/* Weather Icon */}
                  <div className="flex flex-col items-center">
                    <img
                      src={`https://openweathermap.org/img/wn/${weather.weather.icon}@2x.png`}
                    />{" "}
                    <p className="text-white/90 text-lg capitalize mt-2">
                      {weather.weather.description}
                    </p>
                  </div>

                  {/* Vertical Divider */}
                  <div className="w-px h-24 bg-white/60"></div>

                  {/* Temperature Section */}
                  <div className="text-center">
                    {/* Main Temperature */}
                    <div className="text-4xl md:text-5xl font-light text-white mb-2">
                      {weather.temperature.current.toFixed(0)}°
                      <span className="text-3xl">C</span>
                    </div>

                    {/* Min/Max Temperatures */}
                    <div className="flex flex-col text-white/80 text-right">
                      <span className="text-sm">
                        Temp Min: {weather.temperature.min.toFixed(0)}°C
                      </span>
                      <span className="text-sm">
                        Temp Max: {weather.temperature.max.toFixed(0)}°C
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section - Dark */}
              <div className="bg-slate-800/50 p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
                  {/* Left Section */}
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Pressure:</span>
                      <span>{weather.atmospheric.pressure}hPa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Humidity:</span>
                      <span>{weather.atmospheric.humidity}%</span>
                    </div>
                    {weather.visibility && (
                      <div className="flex justify-between">
                        <span className="text-slate-300">Visibility:</span>
                        <span>{(weather.visibility / 1000).toFixed(1)}km</span>
                      </div>
                    )}
                  </div>

                  {/* Middle Section - Wind */}
                  <div className="flex flex-col items-center justify-center">
                    <div
                      className="transform mb-3"
                      style={{ rotate: `${weather.wind.direction}deg` }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-8 h-8 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 3v18m0 0l-6-6m6 6l6-6"
                        />
                      </svg>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-medium">
                        {weather.wind.speed.toFixed(1)}m/s
                      </div>
                      <div className="text-sm text-slate-300">
                        {weather.wind.direction} Degree
                      </div>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Sunrise:</span>
                      <span>{formatTime(weather.sunrise)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Sunset:</span>
                      <span>{formatTime(weather.sunset)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
