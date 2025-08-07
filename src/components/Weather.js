import React, { useContext } from 'react';
import weatherContext from './context/weatherContext';

const Weather = () => {
  const data = useContext(weatherContext);
  console.log(data);

  const formatTemperature = (temperature) => {
    return (temperature - 273.15).toFixed(2);
  };

  const formatFeelsLikeTemperature = (temperature) => {
    return (temperature - 273.15).toFixed(2);
  };

  if (data === null || data.data === null) {
    return <div className="mcontainer"><h3>Enter the correct city name</h3></div>;
  }

  return (
    <div className="container">
      <div className="cityName-temp">
        <h4>{data.data.name}</h4>
        <h1>{formatTemperature(data.data.main.temp)}&deg;C</h1>
        <h4>{data.data.weather[0].main}</h4>
      </div>
      <footer className="footer">
        <div>
          <span>
            <h4>{formatFeelsLikeTemperature(data.data.main.feels_like)}&deg;C</h4>
          </span>
          <span>
            <h4>Feels like</h4>
          </span>
        </div>
        <div>
          <span>
            <h4>{data.data.main.humidity} % </h4>
          </span>
          <span>
            <h3>Humidity</h3>
          </span>
        </div>
        <div>
          <span>
            <h4>{data.data.wind.speed} m/s</h4>
          </span>
          <span>
            <h4>Wind</h4>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Weather;


