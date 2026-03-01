const WeatherCurrent = ({ weatherData }) => {
  return (
    <div className="current_weather">
      <h1 className="weatherH1">CURRENT WEATHER</h1>
      <p className="location weather_element">{weatherData.location}</p>
      <p className="temperature weather_element">{weatherData.temperature}ºc</p>
      <img src={weatherData.icon} className="weather_icon weather_element" />
    </div>
  );
};

export default WeatherCurrent;
