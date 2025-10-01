import React, { useEffect, useRef, useState } from "react";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);

  const search = async (city) => {
    if (city === "") {
      alert("Please enter a city name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
      });
    } catch (error) {
      setWeatherData(false);
      alert("error in fetching data");
    }
  };

  useEffect(() => {
    search("New York");
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 p-6">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-6 w-full max-w-md">
        {/* Search Bar */}
        <div className="flex items-center gap-2 mb-6">
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter city..."
            className="flex-1 p-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => search(inputRef.current.value)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow"
          >
            Search
          </button>
        </div>

        {/* Weather Data */}
        {weatherData ? (
          <>
            <div className="text-center mb-6">
              <p className="text-5xl font-bold text-white">{weatherData.temperature}°C</p>
              <p className="text-xl text-gray-100 mt-2">{weatherData.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/10 p-4 rounded-xl shadow">
                <p className="text-2xl font-semibold text-white">{weatherData.humidity}%</p>
                <span className="text-gray-200">Humidity</span>
              </div>
              <div className="bg-white/10 p-4 rounded-xl shadow">
                <p className="text-2xl font-semibold text-white">{weatherData.windSpeed} km/h</p>
                <span className="text-gray-200">Wind Speed</span>
              </div>
            </div>
          </>
        ) : (
          <p className="text-gray-200 text-center">Search for a city to see weather info</p>
        )}
      </div>
    </div>
  );
};

export default Weather;
