import { useRef, useEffect, useState } from "react";
import "./WeatherApp.css";
import { allIcons, getImageByName } from "../images.js";
import WeatherCurrent from "./weatherCurrent.jsx";
import WeatherConditions from "./WeatherConditions.jsx";
import WeatherForecast from "./WeatherForecast.jsx";

const WeatherApp = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);
  const [forecastTime, setForecastTime] = useState(false);
  const [forecastTemp, setForecastTemp] = useState(false);
  const [forecastIcon, setForecastIcon] = useState(false);

  const search = async (city) => {
    if (city === "") {
      alert("Enter a city name");
      return;
    }
    try {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const weatherResponse = await fetch(weatherUrl);
      const data = await weatherResponse.json();

      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const forecastResponse = await fetch(forecastUrl);
      const forecast_Data = await forecastResponse.json();

      if (!weatherResponse.ok) {
        alert(data.message);
        return;
      }

      console.log(data);
      console.log(forecast_Data);

      const weatherIcon =
        allIcons[data.weather[0].icon] || getImageByName("clear");

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        clouds: data.clouds.all,
        temperature: Math.floor(data.main.temp),
        feels_like: Math.floor(data.main.feels_like),
        location: data.name,
        icon: weatherIcon,
      });

      setForecastTime({
        six_am_time: forecast_Data.list[4].dt_txt.split(" ")[1],
        nine_am_time: forecast_Data.list[5].dt_txt.split(" ")[1],
        twelve_am_time: forecast_Data.list[6].dt_txt.split(" ")[1],
        fifteen_am_time: forecast_Data.list[7].dt_txt.split(" ")[1],
        eighteen_am_time: forecast_Data.list[8].dt_txt.split(" ")[1],
        twenty_one_am_time: forecast_Data.list[9].dt_txt.split(" ")[1],
      });

      setForecastTemp({
        six_am_temp: Math.floor(forecast_Data.list[4].main.temp),
        nine_am_temp: Math.floor(forecast_Data.list[5].main.temp),
        twelve_am_temp: Math.floor(forecast_Data.list[6].main.temp),
        fifteen_am_temp: Math.floor(forecast_Data.list[7].main.temp),
        eighteen_am_temp: Math.floor(forecast_Data.list[8].main.temp),
        twenty_one_am_temp: Math.floor(forecast_Data.list[9].main.temp),
      });

      setForecastIcon({
        six_am_icon: allIcons[forecast_Data.list[4].weather[0].icon],
        nine_am_icon: allIcons[forecast_Data.list[5].weather[0].icon],
        twelve_am_icon: allIcons[forecast_Data.list[6].weather[0].icon],
        fifteen_am_icon: allIcons[forecast_Data.list[7].weather[0].icon],
        eighteen_am_icon: allIcons[forecast_Data.list[8].weather[0].icon],
        twenty_one_am_icon: allIcons[forecast_Data.list[9].weather[0].icon],
      });
    } catch (error) {
      setWeatherData(false);
      setForecastTime(false);
      setForecastTemp(false);
      setForecastIcon(false);
    }
  };

  useEffect(() => {
    search("berlin");
  }, []);

  return (
    <div className="weather">
      <div className="search_bar">
        <label class="search-box">
          <input
            id="weather-search"
            ref={inputRef}
            placeholder="search location"
          />
        </label>
        <img
          src={getImageByName("search")}
          alt="search icon"
          onClick={() => search(inputRef.current.value)}
        />
      </div>
      <div className="weather-contents">
        {weatherData ? (
          <>
            <WeatherCurrent weatherData={weatherData} />
            <WeatherConditions
              weatherData={weatherData}
              getImageByName={getImageByName}
            />
            <h1 className="weatherH1 H1Forecast">TODAY's FORECAST</h1>
            <WeatherForecast
              forecastTime={forecastTime}
              forecastTemp={forecastTemp}
              forecastIcon={forecastIcon}
            />
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
