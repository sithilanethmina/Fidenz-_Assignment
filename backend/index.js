import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import weatherRoutes from "./routes/weather-routes.js";

dotenv.config();
const app = express();
app.use(cors());

app.use("/api/weather", weatherRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
