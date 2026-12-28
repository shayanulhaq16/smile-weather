import React from 'react';

function App () {
  // Mock data for demonstration
  const currentWeather = {
    temperature: 24,
    condition: 'Sunny',
    location: 'San Francisco, CA',
    high: 27,
    low: 18,
    humidity: 65,
    wind: 12,
    icon: '☀️',
  };

  const forecast = [
    { day: 'Mon', icon: '☀️', high: 26, low: 17 },
    { day: 'Tue', icon: '⛅', high: 24, low: 16 },
    { day: 'Wed', icon: '☁️', high: 22, low: 15 },
    { day: 'Thu', icon: '🌧️', high: 20, low: 14 },
    { day: 'Fri', icon: '☀️', high: 25, low: 16 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 flex items-center justify-center p-4">
      {/* Main Card */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-white/50">
        
        {/* Header with app name and smile */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">😊</span>
              <h1 className="text-xl font-bold text-orange-900 tracking-wide">Smile-Weather</h1>
            </div>
            <div className="text-orange-900/70 text-sm font-medium">Today</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-6 pt-4 pb-2">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 text-lg">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search for a city..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-orange-50/80 border border-orange-200/70 text-gray-700 placeholder-gray-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Current Weather Section */}
        <div className="px-6 pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{currentWeather.location}</p>
              <p className="text-6xl font-light text-gray-800 mt-1">
                {currentWeather.temperature}
                <span className="text-2xl align-top">°C</span>
              </p>
              <p className="text-gray-700 font-medium mt-1">{currentWeather.condition}</p>
            </div>
            <div className="text-7xl">{currentWeather.icon}</div>
          </div>

          {/* High / Low */}
          <div className="flex gap-4 mt-4 text-sm">
            <span className="text-gray-600">
              H: <span className="font-semibold text-gray-800">{currentWeather.high}°</span>
            </span>
            <span className="text-gray-600">
              L: <span className="font-semibold text-gray-800">{currentWeather.low}°</span>
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-6 border-t border-orange-200/60"></div>

        {/* Details Grid */}
        <div className="px-6 py-4 grid grid-cols-2 gap-3">
          <div className="bg-orange-50/80 rounded-xl p-3 flex items-center gap-3">
            <span className="text-xl">💧</span>
            <div>
              <p className="text-xs text-gray-500 font-medium">Humidity</p>
              <p className="text-sm font-bold text-gray-800">{currentWeather.humidity}%</p>
            </div>
          </div>
          <div className="bg-yellow-50/80 rounded-xl p-3 flex items-center gap-3">
            <span className="text-xl">💨</span>
            <div>
              <p className="text-xs text-gray-500 font-medium">Wind</p>
              <p className="text-sm font-bold text-gray-800">{currentWeather.wind} km/h</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-6 border-t border-orange-200/60"></div>


        {/* Footer with smile */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 text-center">
          <p className="text-orange-900 text-sm font-medium flex items-center justify-center gap-1">
            <span>☀️</span> Have a smiley day! <span>😊</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;