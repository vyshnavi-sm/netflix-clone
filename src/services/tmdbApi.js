import axios from "axios";

// Your TMDB API key
const API_KEY = "ee1dcc3cfdcc51cdf51b117258d52221"; 
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * Fetch trending movies of the week
 */
export const fetchTrendingMovies = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/trending/all/week`, {
      params: { api_key: API_KEY },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    return [];
  }
};

/**
 * Fetch popular movies
 */
export const fetchPopularMovies = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
      params: { api_key: API_KEY },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

/**
 * Fetch upcoming movies
 */
export const fetchUpcomingMovies = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/upcoming`, {
      params: { api_key: API_KEY },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching upcoming movies:", error);
    return [];
  }
};

/**
 * Fetch top-rated movies
 */
export const fetchTopRatedMovies = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/top_rated`, {
      params: { api_key: API_KEY },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching top-rated movies:", error);
    return [];
  }
};

/**
 * Fetch a single movie by ID
 * @param {number} id - Movie ID
 */
export const fetchMovieById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/${id}`, {
      params: { api_key: API_KEY },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie with ID ${id}:`, error);
    return null;
  }
};

/**
 * Fetch videos (trailers) for a movie
 * @param {number} id - Movie ID
 */
export const fetchMovieVideos = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/${id}/videos`, {
      params: { api_key: API_KEY },
    });
    return response.data.results; // Array of videos
  } catch (error) {
    console.error(`Error fetching videos for movie ID ${id}:`, error);
    return [];
  }
};
/**
 * Fetch related / similar movies
 * @param {number} id - Movie ID
 */
export const fetchRelatedMovies = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/movie/${id}/similar`,
      {
        params: { api_key: API_KEY },
      }
    );
    return response.data.results;
  } catch (error) {
    console.error(`Error fetching related movies for ID ${id}:`, error);
    return [];
  }
};
