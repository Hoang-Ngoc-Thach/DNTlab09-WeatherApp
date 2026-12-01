import { WeatherModel } from '../models/WeatherModel';

const API_KEY = 'YOUR_API_KEY';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const getWeatherByCity = async (city: string): Promise<WeatherModel> => {
  const url =
    `${BASE_URL}?q=${encodeURIComponent(city)}` +
    `&appid=${API_KEY}` +
    `&units=metric` +
    `&lang=en`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Không tìm thấy thành phố');
  }

  const data = await response.json();

  return {
    cityName: data.name,
    temperature: data.main.temp,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
  };
};

export const getWeatherByLocation = async (
  latitude: number,
  longitude: number,
): Promise<WeatherModel> => {
  const url =
    `${BASE_URL}?lat=${latitude}` +
    `&lon=${longitude}` +
    `&appid=${API_KEY}` +
    `&units=metric` +
    `&lang=en`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Không thể lấy dữ liệu thời tiết');
  }

  const data = await response.json();

  return {
    cityName: data.name,
    temperature: data.main.temp,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
  };
};
