import axios from "axios";
import { useRef, useState } from "react";

function App() {


  const cityRef = useRef();
  const [weather, setWeather] = useState([]);

  const getWeather = async (e) => {
    e.preventDefault();


    try {

      if (cityRef.current.value.trim()) {

        const response = await axios(`https://geocoding-api.open-meteo.com/v1/search?name=${cityRef.current.value.trim()}&count=1`);

        const result = response?.data?.results;

        if (result) {

          setWeather(result[0])
          
        } else {

          alert("It is not the city that you searched! ")

        }


        console.log(response.data);

      } else {
        alert("There is not any city to check its weather! ")
      }

    } catch (error) {
      console.log(error);

    }


  }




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

        <form onSubmit={getWeather} className="px-6 pt-4 pb-2 flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 text-lg">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search for a city..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-orange-50/80 border border-orange-200/70 text-gray-700 placeholder-gray-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all"
              ref={cityRef}
            />
          </div>

          <button
            type="submit"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 text-orange-900 font-semibold text-sm hover:from-yellow-500 hover:to-orange-500 transition-all shadow-sm"
          >
            Search
          </button>
        </form>

        {/* Empty State / Current Weather Section */}
        {weather?.name ? (
          <>
            {/* Current Weather Section */}
            <div className="px-6 pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">
                    {`${weather.name}, ${weather.admin1 || ""} ${weather.country || ""}`.trim()}
                  </p>
                  <p className="text-6xl font-light text-gray-800 mt-1">
                    {weather.latitude ? weather.latitude.toFixed(2) : "--"}
                    <span className="text-2xl align-top">°N</span>
                  </p>
                  <p className="text-gray-700 font-medium mt-1">
                    {weather.timezone || "Timezone"}
                  </p>
                </div>
              </div>

              {/* High / Low */}
              <div className="flex gap-4 mt-4 text-sm">
                <span className="text-gray-600">
                  Long: <span className="font-semibold text-gray-800">
                    {weather.longitude ? `${weather.longitude.toFixed(2)}°E` : "--"}
                  </span>
                </span>
                <span className="text-gray-600">
                  Elev: <span className="font-semibold text-gray-800">
                    {weather.elevation ? `${weather.elevation} m` : "--"}
                  </span>
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="mx-6 border-t border-orange-200/60"></div>

            {/* Details Grid */}
            <div className="px-6 py-4 grid grid-cols-2 gap-3">
              <div className="bg-orange-50/80 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">👥</span>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Population</p>
                  <p className="text-sm font-bold text-gray-800">
                    {weather.population ? weather.population.toLocaleString() : "--"}
                  </p>
                </div>
              </div>
              <div className="bg-yellow-50/80 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">🏔️</span>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Elevation</p>
                  <p className="text-sm font-bold text-gray-800">
                    {weather.elevation ? `${weather.elevation} m` : "--"}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Empty State */}
            <div className="px-6 pt-6 pb-6 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-200 to-orange-200 flex items-center justify-center shadow-inner mb-4">
                <span className="text-5xl">🌤️</span>
              </div>
              <h2 className="text-lg font-bold text-gray-800">
                No city selected yet
              </h2>
              <p className="text-sm text-gray-500 mt-1 max-w-xs">
                Search for a city above to see its location details and weather info.
              </p>

            </div>


          </>
        )}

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