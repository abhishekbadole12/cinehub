import axios from "axios";
import { Movie } from "../types/movies";
import { CONFIG } from "../config/env";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = CONFIG.TMDB_API_KEY;

if (!API_KEY) throw new Error("TMDB API Key missing in .env");

/**
 * Fetch trending movies (default: week)
 */
export const fetchTrendingMovies = async (
  timeWindow: "day" | "week" = "week"
): Promise<Movie[]> => {
  const url = `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}&language=en-US`;

  const { data } = await axios.get(url);
  return data.results;
};

/**
 * Fetch movie details, credits, and similar movies by ID
 */
export const fetchMovieDetails = async (movieId: number): Promise<any> => {
  const movieUrl = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`;
  const creditsUrl = `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}&language=en-US`;
  const similarUrl = `${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}&language=en-US`;

  const [movieRes, creditsRes, similarRes] = await Promise.all([
    axios.get(movieUrl),
    axios.get(creditsUrl),
    axios.get(similarUrl),
  ]);

  return {
    ...movieRes.data,
    credits: creditsRes.data,
    similar: similarRes.data.results,
  };
};
