import { fetchAllWeatherData } from "../services/weatherService.js";

export const getWeatherData = async (req, res) => {
  try {
    const weatherList = await fetchAllWeatherData();
    return res.json(weatherList);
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
