const WeatherConditions = ({ weatherData, getImageByName }) => {
  return (
    <div className="weather_data">
      <h1 className="weatherH1">AIR CONDITIONS</h1>
      <div className="col">
        <img
          src={getImageByName("temperature")}
          alt="temperature icon"
          className="feelslike_icon"
        />
        <div>
          <p>{weatherData.feels_like} ºc</p>
          <span>Real Feel</span>
        </div>
      </div>
      <div className="col">
        <img src={getImageByName("humidity")} alt="humidity icon" />
        <div>
          <p>{weatherData.humidity} %</p>
          <span>Humidity</span>
        </div>
      </div>
      <div className="col">
        <img src={getImageByName("wind")} alt="wind icon" />
        <div>
          <p>{weatherData.windSpeed} km/h</p>
          <span>Wind Speed</span>
        </div>
      </div>
      <div className="col">
        <img
          src={getImageByName("clouds")}
          alt="cloud icon"
          className="cloudsImage"
        />
        <div>
          <p>{weatherData.clouds} %</p>
          <span>Clouds</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherConditions;
