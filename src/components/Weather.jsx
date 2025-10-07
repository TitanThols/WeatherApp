import React, { useEffect, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

export default function Weather() {
  const [weatherData, setWeatherData] = useState(null);
  const [Location, setLocation] = useState("TamilNadu");
  const [query, setQuery] = useState(""); // user input

  useEffect(() => {
    if (!Location) return; // do nothing if Location is empty

    async function fetchWeather() {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${Location}&appid=b575b98abf4f2ef25bb4adbfba3c8a20&units=metric`
      );
      const data = await res.json();

      if (data.cod === 200) {
        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location: data.name,
          icon: data.weather[0].icon,
        });
      } else {
        alert("City not found");
      }
    }

    fetchWeather();
  }, [Location]);

  function handleSearch() {
    if (query.trim() !== "") {
      setLocation(query);
      setQuery("");
    }
  }

  return (
    <div className="Main">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <img
          src={search_icon}
          alt="search-icon"
          onClick={handleSearch}
          style={{ cursor: "pointer" }}
        />
      </div>

      {weatherData && (
        <>
          <div className="weather-icon">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
              alt="weather icon"
            />
            <p>{weatherData.temperature}°C</p>
            <p>{weatherData.location}</p>
          </div>

          <div className="more-info">
            <div className="col">
              <img src={humidity_icon} alt="humidity" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={wind_icon} alt="wind" />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
