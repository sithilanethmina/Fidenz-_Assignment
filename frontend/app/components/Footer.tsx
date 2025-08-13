"use client";

export default function Footer() {
  return (
    <footer className="bg-slate-800/30 backdrop-blur-sm border-t border-slate-600/30 mt-12">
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
  );
}
