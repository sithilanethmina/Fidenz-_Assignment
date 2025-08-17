import express from "express";
import { getWeatherData } from "../controllers/weather-controller.js";
import { authenticateToken } from "../middleware/auth.js";
const router = express.Router();

router.get("/", authenticateToken, getWeatherData);

export default router;
