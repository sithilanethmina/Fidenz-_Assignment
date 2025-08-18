import dotenv from "dotenv";
import { OPENWEATHER_API_BASE_URL, OPENWEATHER_API_UNITS } from "../config/appConfig.js";
import { cache } from "../util/cache.js";
import fs from "fs";
import axios from "axios";

dotenv.config({ path: "./.env" });

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const citiesData = JSON.parse(fs.readFileSync("./data/cities.json", "utf-8"));
const cityCodeArray = citiesData.List.map((city) => city.CityCode);
const cityCodes = cityCodeArray.join(",");

export const fetchAllWeatherData = async () => {
  if (!WEATHER_API_KEY) {
    throw new Error("Weather API key not configured");
  }

  const cachedData = cache.get("weatherData");
  if (cachedData) {
    console.log(
      "🔄 Returning cached weather data from backend:",
      cachedData.length,
      "cities"
    );
    return cachedData;
  }

  try {
    const response = await axios.get(
      `${
      OPENWEATHER_API_BASE_URL
    }/group?id=${cityCodes}&units=${OPENWEATHER_API_UNITS}&appid=${WEATHER_API_KEY}`
    );

    const weatherList = response.data.list.map((city) => ({
      id: city.id,
      name: city.name,
      country: city.sys.country,
      coordinates: {
        lat: city.coord.lat,
        lon: city.coord.lon,
      },
      weather: {
        main: city.weather[0].main,
        description: city.weather[0].description,
        icon: city.weather[0].icon,
        id: city.weather[0].id,
      },
      temperature: {
        current: city.main.temp,
        feelsLike: city.main.feels_like,
        min: city.main.temp_min,
        max: city.main.temp_max,
      },
      atmospheric: {
        pressure: city.main.pressure,
        humidity: city.main.humidity,
        seaLevel: city.main.sea_level || null,
        groundLevel: city.main.grnd_level || null,
      },
      wind: {
        speed: city.wind?.speed || 0,
        direction: city.wind?.deg || 0,
        gust: city.wind?.gust || null,
      },
      clouds: {
        coverage: city.clouds?.all || 0,
      },
      visibility: city.visibility || null,
      sunrise: city.sys.sunrise
        ? new Date(city.sys.sunrise * 1000).toISOString()
        : null,
      sunset: city.sys.sunset
        ? new Date(city.sys.sunset * 1000).toISOString()
        : null,
      timezone: city.timezone || 0,
      lastUpdated: new Date(city.dt * 1000).toISOString(),
      source: "group_api",
    }));

    cache.set("weatherData", weatherList);
    return weatherList;
  } catch (groupError) {
    console.log(
      "Group API failed, falling back to individual calls:",
      groupError.response?.data || groupError.message
    );

    const weatherPromises = citiesData.List.map(async (city) => {
      try {
        const response = await axios.get(
          `${
          OPENWEATHER_API_BASE_URL
        }/weather?id=${city.CityCode}&units=${OPENWEATHER_API_UNITS}&appid=${WEATHER_API_KEY}`
        );
        const data = response.data;
        return {
          id: data.id,
          name: data.name,
          country: data.sys.country,
          coordinates: {
            lat: data.coord.lat,
            lon: data.coord.lon,
          },
          weather: {
            main: data.weather[0].main,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            id: data.weather[0].id,
          },
          temperature: {
            current: data.main.temp,
            feelsLike: data.main.feels_like,
            min: data.main.temp_min,
            max: data.main.temp_max,
          },
          atmospheric: {
            pressure: data.main.pressure,
            humidity: data.main.humidity,
            seaLevel: data.main.sea_level || null,
            groundLevel: data.main.grnd_level || null,
          },
          wind: {
            speed: data.wind?.speed || 0,
            direction: data.wind?.deg || 0,
            gust: data.wind?.gust || null,
          },
          clouds: {
            coverage: data.clouds?.all || 0,
          },
          visibility: data.visibility || null,
            sunrise: data.sys.sunrise
            ? new Date(data.sys.sunrise * 1000).toISOString()
            : null,
          sunset: data.sys.sunset
            ? new Date(data.sys.sunset * 1000).toISOString()
            : null,
          timezone: data.timezone || 0,
          lastUpdated: new Date(data.dt * 1000).toISOString(),
          source: "individual_api",
        };
      } catch (error) {
        console.error(
          `Failed to fetch weather for city ${city.CityCode}:`,
          error.response?.data || error.message
        );
        return null;
      }
    });

    const weatherResults = await Promise.all(weatherPromises);
    const weatherList = weatherResults.filter((result) => result !== null);

    cache.set("weatherData", weatherList);
    return weatherList;
  }
};