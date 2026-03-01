const WeatherForecast = ({ forecastTime, forecastTemp, forecastIcon }) => {
  return (
    <div className="forecast_data">
      <div className="hourly_forecast six_am">
        <p className="forecast_element">{forecastTime.six_am_time}</p>
        <img src={forecastIcon.six_am_icon} className="forecast_element" />
        <p className="forecast_element">{forecastTemp.six_am_temp}ºc</p>
      </div>
      <div className="hourly_forecast nine_am">
        <p className="forecast_element">{forecastTime.nine_am_time}</p>
        <img src={forecastIcon.nine_am_icon} className="forecast_element" />
        <p className="forecast_element">{forecastTemp.nine_am_temp}ºc</p>
      </div>
      <div className="hourly_forecast twelve_am">
        <p className="forecast_element">{forecastTime.twelve_am_time}</p>
        <img src={forecastIcon.twelve_am_icon} className="forecast_element" />
        <p className="forecast_element">{forecastTemp.twelve_am_temp}ºc</p>
      </div>
      <div className="hourly_forecast fifteen_am">
        <p className="forecast_element">{forecastTime.fifteen_am_time}</p>
        <img src={forecastIcon.fifteen_am_icon} className="forecast_element" />
        <p className="forecast_element">{forecastTemp.fifteen_am_temp}ºc</p>
      </div>
      <div className="hourly_forecast eighteen_am">
        <p className="forecast_element">{forecastTime.eighteen_am_time}</p>
        <img src={forecastIcon.eighteen_am_icon} className="forecast_element" />
        <p className="forecast_element">{forecastTemp.eighteen_am_temp}ºc</p>
      </div>
      <div className="hourly_forecast twenty_one_am">
        <p className="forecast_element">{forecastTime.twenty_one_am_time}</p>
        <img
          src={forecastIcon.twenty_one_am_icon}
          className="forecast_element"
        />
        <p className="forecast_element">{forecastTemp.twenty_one_am_temp}ºc</p>
      </div>
    </div>
  );
};

export default WeatherForecast;
