import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const DEFAULT_CITY = "São Paulo, SP";

export function useLocalWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  function updateWeatherData(data) {
    if (data.error) {
      setError(data.message || "Não foi possível buscar os dados do clima.");
      setWeather(null);
      setForecast([]);
      return;
    }

    if (!data.results || !data.results.forecast) {
      setError("Dados de clima indisponíveis no momento.");
      setWeather(null);
      setForecast([]);
      return;
    }

    setError("");
    setWeather(data.results);
    setForecast(data.results.forecast.slice(1, 4));
  }

  async function fetchWeatherByCity(cityName) {
    try {
      setLoading(true);
      setError("");

      const encodedCity = encodeURIComponent(cityName);

      const response = await fetch(
        `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&city_name=${encodedCity}`,
      );

      const data = await response.json();

      updateWeatherData(data);
    } catch (error) {
      console.error("Erro ao buscar clima pela cidade:", error);
      setError("Erro ao buscar clima pela cidade.");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }

  async function fetchWeatherByCoords(latitude, longitude) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&lat=${latitude}&lon=${longitude}`,
      );

      const data = await response.json();

      updateWeatherData(data);
    } catch (error) {
      console.error("Erro ao buscar clima pela localização:", error);

      fetchWeatherByCity(DEFAULT_CITY);
    } finally {
      setLoading(false);
    }
  }

  function getUserLocation() {
    if (!navigator.geolocation) {
      setError("Geolocalização não disponível. Mostrando cidade padrão.");
      fetchWeatherByCity(DEFAULT_CITY);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        console.error("Erro ao obter localização:", error);

        setError(
          "Não foi possível acessar sua localização. Mostrando cidade padrão.",
        );
        fetchWeatherByCity(DEFAULT_CITY);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  }

  function fetchWeather() {
    if (!city.trim()) {
      setError("Digite o nome de uma cidade.");
      return;
    }

    fetchWeatherByCity(city);
  }

  useEffect(() => {
    getUserLocation();
  }, []);

  return {
    weather,
    forecast,
    loading,
    city,
    setCity,
    fetchWeather,
    error,
  };
}
