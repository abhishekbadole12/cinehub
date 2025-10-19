import express from "express";
import cors from "cors";
import helmet from "helmet";
// import dotenv from "dotenv";
// import { CONFIG } from "./config/env";

// Routes
import movieRoutes from "./routes/movieRoutes";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// Routes
app.use("/api", movieRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("🎬 Movie Backend API is running...");
});

export default app;
