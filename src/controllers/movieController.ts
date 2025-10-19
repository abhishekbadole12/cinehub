import { Request, Response } from "express";
import { fetchTrendingMovies, fetchMovieDetails } from "../services/tmdbService";

// Get trending movies handler
export const getTrendingMovies = async (req: Request, res: Response) => {
  try {
    const timeWindow = (req.params.timeWindow as "day" | "week") || "week";
    const movies = await fetchTrendingMovies(timeWindow);
    res.status(200).json({ status: "success", count: movies.length, results: movies });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Failed to fetch trending movies" });
  }
};

// Get movie details handler
export const getMovieDetails = async (req: Request, res: Response) => {
  try {
    const movieId = Number(req.params.id);
    if (isNaN(movieId)) {
      return res.status(400).json({ status: "error", message: "Invalid movie ID" });
    }

    const movie = await fetchMovieDetails(movieId);
    res.status(200).json({ status: "success", movie });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Failed to fetch movie details" });
  }
};