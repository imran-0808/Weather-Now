import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({ data }) => {
  const { name, main, weather, wind } = data;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <h3>{weather[0].main}</h3>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p className="temp">{Math.round(main.temp)}°C</p>

      <div className="details">
        <p>💧 Humidity: {main.humidity}%</p>
        <p>🌬️ Wind: {wind.speed} m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;
