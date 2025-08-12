import dotenv from "dotenv";
import { cache } from "../util/cache.js";
import fs from "fs";
import axios from "axios";

dotenv.config({ path: "./.env" });

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const citiesData = JSON.parse(fs.readFileSync("./data/cities.json", "utf-8"));
const cityCodes = citiesData.List.map((city) => city.CityCode).join(",");
console.log("cityCodes:", cityCodes);
console.log(
  `https://api.openweathermap.org/data/2.5/group?id=${cityCodes}&units=metric&appid=${WEATHER_API_KEY}`
);

export const getWeatherData = async (req, res) => {
  try {
    if (!WEATHER_API_KEY) {
      return res.status(500).json({ error: "Weather API key not configured" });
    }

    const cachedData = cache.get("weatherData");
    if (cachedData) {
      return res.json(cachedData);
    }

    // Try group endpoint first, fallback to individual calls if it fails
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/group?id=${cityCodes}&units=metric&appid=${WEATHER_API_KEY}`
      );

      const weatherList = response.data.list.map((city) => ({
        name: city.name,
        description: city.weather[0].description,
        temp: city.main.temp,
      }));

      cache.set("weatherData", weatherList);
      return res.json(weatherList);
    } catch (groupError) {
      console.log(
        "Group API failed, falling back to individual calls:",
        groupError.response?.data || groupError.message
      );

      // Fallback: Make individual API calls
      const weatherPromises = citiesData.List.map(async (city) => {
        try {
          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?id=${city.CityCode}&units=metric&appid=${WEATHER_API_KEY}`
          );
          return {
            name: response.data.name,
            description: response.data.weather[0].description,
            temp: response.data.main.temp,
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
      return res.json(weatherList);
    }
  } catch (error) {
    console.error(
      "Error fetching weather data:",
      error.response?.data || error.message
    );
    return res.status(500).json({
      error: "Failed to fetch weather data",
      details: error.response?.data || error.message,
    });
  }
};
