import { Router } from "express";
import { getTrendingMovies, getMovieDetails } from "../controllers/movieController";

const router = Router();

/**
 * @route   GET /api/movies/trending/:timeWindow
 * @desc    Get trending movies (day or week)
 * @access  Public
 * Example: /api/movies/trending/:week
 */
router.get("/trending/movie/:timeWindow", getTrendingMovies);

/**
 * @route   GET /api/movies/:id
 * @desc    Get detailed info of a movie (details + credits + similar)
 * @access  Public
 */
router.get("/movie/:id", getMovieDetails);

export default router;