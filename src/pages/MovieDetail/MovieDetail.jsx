import React, { useEffect, useState } from "react";
import "./MovieDetail.css";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieById, fetchRelatedMovies } from "../../services/tmdbApi";
import { useWatchlist } from "../../context/WatchlistContext";
import logo from "../../assets/Netflix_Logo_RGB.png"

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [related, setRelated] = useState([]);

  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  useEffect(() => {
    const loadMovie = async () => {
      const movieData = await fetchMovieById(id);
      setMovie(movieData);

      const relatedMovies = await fetchRelatedMovies(id);
      setRelated(relatedMovies); // ✅ FIXED
    };

    loadMovie();
  }, [id]);

  if (!movie) return <p className="loading">Loading...</p>;

  const isInWatchlist = watchlist.some((m) => m.id === movie.id);

  return (
    <div className="movie-detail-page">

      {/* NAVBAR */}
      <div className="movie-navbar">
        <img
          src={logo}
          alt="Netflix"
          className="nav-logo"
          onClick={() => navigate("/")}
        />
      </div>

      {/* HEADER */}
      <div className="movie-header">
        <div className="movie-header-left">
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
          />
        </div>

        <div className="movie-header-right">
          <h1>{movie.title}</h1>

          <div className="movie-meta">
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
            <span>{movie.release_date?.slice(0, 4)}</span>
            <span>{movie.runtime} min</span>
          </div>

          {/* OVERVIEW */}
          <p className="movie-overview">{movie.overview}</p>

          {/* BUTTONS */}
          <div className="movie-buttons">
            <button
              className="play-btn"
              onClick={() => navigate(`/player/${movie.id}`)}
            >
              ▶ Play
            </button>

            <button
              className="watchlist-btn"
              onClick={() =>
                isInWatchlist
                  ? removeFromWatchlist(movie.id)
                  : addToWatchlist(movie)
              }
            >
              {isInWatchlist ? "✓ In Watchlist" : "+ My List"}
            </button>
          </div>

          {/* FULL DETAILS */}
          <div className="movie-details">
            <p>
              <strong>Genres:</strong>{" "}
              {movie.genres?.map((g) => g.name).join(", ")}
            </p>
            <p><strong>Status:</strong> {movie.status}</p>
            <p><strong>Release Date:</strong> {movie.release_date}</p>
          </div>
        </div>
      </div>

      {/* RELATED MOVIES */}
      <div className="related-section">
        <h2>More Like This</h2>
        <div className="related-row">
          {related.map((rel) => (
            <img
              key={rel.id}
              src={`${IMAGE_BASE_URL}${rel.poster_path}`}
              alt={rel.title}
              onClick={() => navigate(`/movie/${rel.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
