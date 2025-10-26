import express from "express";
import cors from "cors";
import helmet from "helmet";

// Routes
import movieRoutes from "./routes/movieRoutes";
import authRoutes from "./routes/authRoutes";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// Routes
app.use("/api", movieRoutes);
app.use("/api/auth", authRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("🎬 Movie Backend API is running...");
});

export default app;
