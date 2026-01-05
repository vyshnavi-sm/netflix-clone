import React, { useEffect, useState } from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchUpcomingMovies,
  fetchTopRatedMovies,
} from "../../services/tmdbApi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const Home = () => {
  const [bannerMovie, setBannerMovie] = useState(null);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [topRated, setTopRated] = useState([]);

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/");
    }
  }, [user, loading, navigate]);

  if (loading) return null;

  useEffect(() => {
    const getMovies = async () => {
      const trendingData = await fetchTrendingMovies();
      const popularData = await fetchPopularMovies();
      const upcomingData = await fetchUpcomingMovies();
      const topRatedData = await fetchTopRatedMovies();

      setTrending(trendingData);
      setPopular(popularData);
      setUpcoming(upcomingData);
      setTopRated(topRatedData);

      if (trendingData.length > 0) {
        setBannerMovie(trendingData[0]);
      }
    };

    getMovies();
  }, []);

  // 🎞 Movie rows
  const renderMovieRow = (title, movies, isFirst = false) => (
    <div className={`movie-row ${isFirst ? "first-row" : ""}`}>
      <h2>{title}</h2>
      <div className="movies-container">
        {movies.map(
          (movie) =>
            movie.poster_path && (
              <img
                key={movie.id}
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title || movie.name}
                className="movie-card"
                onClick={() => navigate(`/movie/${movie.id}`)} // ✅ FIXED
              />
            )
        )}
      </div>
    </div>
  );

  return (
    <div className="home">
      <Navbar />

      {bannerMovie && bannerMovie.backdrop_path && (
        <div className="hero">
          <img
            src={`${IMAGE_BASE_URL}${bannerMovie.backdrop_path}`}
            alt={bannerMovie.title || bannerMovie.name}
            className="banner-image"
          />

          <div className="hero-caption">
            <h1>{bannerMovie.title || bannerMovie.name}</h1>
            <p>{bannerMovie.overview}</p>
        <br></br>
            <div className="hero-buttons">
              {/* ▶ PLAY */}
              <button onClick={() => navigate(`/player/${bannerMovie.id}`)}>
                <PlayArrowIcon /> Play
              </button>

              {/* ℹ MORE INFO */}
              <button onClick={() => navigate(`/movie/${bannerMovie.id}`)}>
                <InfoOutlinedIcon /> More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {renderMovieRow("Trending", trending, true)}
      {renderMovieRow("Popular on Netflix", popular)}
      {renderMovieRow("Upcoming", upcoming)}
      {renderMovieRow("Top Picks for You", topRated)}

      <Footer />
    </div>
  );
};

export default Home;
