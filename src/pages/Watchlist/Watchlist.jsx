import React from "react";
import "./Watchlist.css";
import { useNavigate } from "react-router-dom";
import { useWatchlist } from "../../context/WatchlistContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const navigate = useNavigate();

  return (
    <div className="watchlist-page">
      <h1>My List</h1>

      {watchlist.length === 0 ? (
        <div className="empty-state">
          <p>Your watchlist is empty</p>
          <button onClick={() => navigate("/")}>
            Browse Movies
          </button>
        </div>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((movie) => (
            <div className="watchlist-card" key={movie.id}>
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
                onClick={() => navigate(`/movie/${movie.id}`)}
              />

              <button
                className="remove-btn"
                onClick={() => removeFromWatchlist(movie.id)}
                title="Remove from My List"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
