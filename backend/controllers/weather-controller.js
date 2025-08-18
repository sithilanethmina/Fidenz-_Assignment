// Import necessary modules and libraries
import dotenv from "dotenv";
import { cache } from "../util/cache.js";
import fs from "fs";
import axios from "axios";

// Load environment variables from .env file
dotenv.config({ path: "./.env" });

// Get the OpenWeatherMap API key from environment variables
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

// Load and parse the list of cities from a local JSON file
const citiesData = JSON.parse(fs.readFileSync("./data/cities.json", "utf-8"));

// Extract city codes into an array
const cityCodeArray = citiesData.List.map((city) => city.CityCode);

// Join city codes into a comma-separated string for API calls
const cityCodes = cityCodeArray.join(",");

/**
 * Fetches weather data for a predefined list of cities.
 *
 * This controller first checks for cached data. If valid cache exists, it returns the cached data.
 * Otherwise, it attempts to fetch weather data using the OpenWeatherMap 'group' endpoint for efficiency.
 * If the 'group' endpoint fails, it falls back to making individual API calls for each city.
 * The fetched data is then cached for subsequent requests.
 *
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 */
export const getWeatherData = async (req, res) => {
  try {
    // Check if the API key is configured
    if (!WEATHER_API_KEY) {
      return res.status(500).json({ error: "Weather API key not configured" });
    }

    // --- 1. Check for cached data ---
    const cachedData = cache.get("weatherData");
    if (cachedData) {
      console.log(
        "🔄 Returning cached weather data from backend:",
        cachedData.length,
        "cities"
      );
      return res.json(cachedData);
    }

    // --- 2. Try fetching data using the 'group' endpoint for efficiency ---
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/group?id=${cityCodes}&units=metric&appid=${WEATHER_API_KEY}`
      );

      // --- 3. Process and structure the data from the 'group' response ---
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

      // --- 4. Cache the new data ---
      cache.set("weatherData", weatherList);
      return res.json(weatherList);
    } catch (groupError) {
      console.log(
        "Group API failed, falling back to individual calls:",
        groupError.response?.data || groupError.message
      );

      // --- 5. Fallback: Make individual API calls if the 'group' endpoint fails ---
      const weatherPromises = citiesData.List.map(async (city) => {
        try {
          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?id=${city.CityCode}&units=metric&appid=${WEATHER_API_KEY}`
          );
          console.log(response.data);

          const data = response.data;
          // --- 6. Process and structure the data from individual responses ---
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

      // --- 7. Wait for all individual requests and filter out failures ---
      const weatherResults = await Promise.all(weatherPromises);
      const weatherList = weatherResults.filter((result) => result !== null);

      // --- 8. Cache the new data from individual calls ---
      cache.set("weatherData", weatherList);
      return res.json(weatherList);
    }
  } catch (error) {
    // --- 9. Handle critical errors ---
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
