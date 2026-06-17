import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import { DailyForecastCard } from "./components/DailyForecastCard";
import { Loading } from "./components/Loading/Loading";
import { useLocalWeather } from "./hooks/useLocalWeather";

function App() {
  const { weather, forecast, loading, city, setCity, fetchWeather, error } =
    useLocalWeather();

  return (
    <div className="app-container">
      <SearchBar city={city} setCity={setCity} onSearch={fetchWeather} />

      {loading && <Loading />}

      {error && <p className="error-message">{error}</p>}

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
