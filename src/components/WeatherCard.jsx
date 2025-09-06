const WeatherCard = ({ weather }) => {
  return (
    <div className="bg-white bg-opacity-20 backdrop-blur-md p-6 rounded-xl text-center text-white shadow-lg w-80">
      <h2 className="text-2xl font-bold mb-2">
        {weather.name}, {weather.sys.country}
      </h2>
      <p className="text-xl mb-2">{weather.weather[0].main}</p>
      <p className="text-3xl font-bold mb-2">{Math.round(weather.main.temp)}°C</p>
      <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} m/s</p>
    </div>
  );
};

export default WeatherCard;
