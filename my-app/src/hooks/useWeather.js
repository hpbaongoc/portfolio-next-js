import { useState, useEffect, useCallback } from 'react';

const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getWeatherDisplay = (wmoCode) => {
    const iconBaseClass = 'weather-icon fas';
    
    if (wmoCode === 0) return { icon: `${iconBaseClass} fa-sun`, description: 'Clear sky' };
    if (wmoCode >= 1 && wmoCode <= 3) return { icon: `${iconBaseClass} fa-cloud-sun`, description: 'Partly cloudy' };
    if (wmoCode >= 45 && wmoCode <= 48) return { icon: `${iconBaseClass} fa-smog`, description: 'Fog' };
    if (wmoCode >= 51 && wmoCode <= 65) return { icon: `${iconBaseClass} fa-cloud-rain`, description: 'Rain' };
    if (wmoCode >= 66 && wmoCode <= 67) return { icon: `${iconBaseClass} fa-cloud-showers-heavy`, description: 'Freezing rain' };
    if (wmoCode >= 71 && wmoCode <= 75) return { icon: `${iconBaseClass} fa-snowflake`, description: 'Snow' };
    if (wmoCode >= 80 && wmoCode <= 82) return { icon: `${iconBaseClass} fa-cloud-showers-heavy`, description: 'Heavy rain' };
    if (wmoCode >= 95 && wmoCode <= 99) return { icon: `${iconBaseClass} fa-bolt`, description: 'Thunderstorm' };
    
    return { icon: `${iconBaseClass} fa-question-circle`, description: 'Unknown' };
  };

  const fetchWeatherData = useCallback(async (latitude, longitude) => {
    const OPENMETEO_BASE_URL = 'https://api.open-meteo.com/v1/forecast?current_weather=true&';
    
    setLoading(true);
    setError(null);
    
    try {
      const WEATHER_URL = `${OPENMETEO_BASE_URL}latitude=${latitude}&longitude=${longitude}`;
      const response = await fetch(WEATHER_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      
      const data = await response.json();
      const weather = data.current_weather;

      if (!weather) {
        throw new Error("No weather data found.");
      }

      const { icon, description } = getWeatherDisplay(weather.weathercode);
      
      // Get location info
      const locationResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
      const locationData = await locationResponse.json();
      const locationName = locationData.address.city || locationData.address.town || locationData.address.village || 'Current Location';

      setWeatherData({
        locationName,
        temperature: weather.temperature,
        description,
        windspeed: weather.windspeed,
        icon
      });

    } catch (err) {
      setError('Cannot load weather data. API error or connection lost.');
      console.error("Error loading weather data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const getLocationAndFetchWeather = useCallback(() => {
    setLoading(true);
    setError(null);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetchWeatherData(lat, lon);
        },
        (err) => {
          console.error("Geolocation error:", err);
          setError('Location access denied or failed. Please allow location access.');
          setLoading(false);
        }
      );
    } else {
      setError('Browser does not support Geolocation.');
      setLoading(false);
    }
  }, [fetchWeatherData]);

  useEffect(() => {
    getLocationAndFetchWeather();
  }, [getLocationAndFetchWeather]);

  return {
    data: weatherData,
    loading,
    error,
    refreshWeather: getLocationAndFetchWeather
  };
};

export default useWeather;