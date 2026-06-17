import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import { useEffect, useState } from "react";
import { DailyForecastCard } from "./components/DailyForecastCard";
import { Loading } from "./components/Loading/Loading";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("São Paulo, SP");

  async function fetchWeather() {
    if (!city.trim()) {
      return;
    }

    try {
      setLoading(true);
      const cityName = encodeURIComponent(city);

      const response = await fetch(
        `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&city_name=${cityName}`,
      );
      const data = await response.json();

      if (data.results) {
        setWeather(data.results);
        setForecast(data.results.forecast.slice(1, 4));
      }
    } catch (error) {
      console.error("Erro ao buscar dados da API", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="app-container">
      <SearchBar city={city} setCity={setCity} onSearch={fetchWeather} />
      {loading && <Loading />}

      {!loading && weather && (
        <>
          <h1>
            {weather.city}

            <span>
              Nascer do Sol: {weather.sunrise} | Pôr do Sol: {weather.sunset}
            </span>
          </h1>
          <WeatherCard weather={weather} />
          <DailyForecastCard forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;
