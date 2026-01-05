import React, { useEffect, useState } from "react";
import "./Player.css";
import { useNavigate, useParams } from "react-router-dom";

const API_KEY = "ee1dcc3cfdcc51cdf51b117258d52221"; 

const Player = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [videoKey, setVideoKey] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      setVideoKey(""); // Reset previous video
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}&language=en-US`
        );
        const data = await res.json();
        
        if (data.results && data.results.length > 0) {
          // 1. Try to find a Trailer
          let trailer = data.results.find(
            (vid) => vid.site === "YouTube" && vid.type === "Trailer"
          );

          // 2. If no trailer, try to find a Teaser
          if (!trailer) {
            trailer = data.results.find(
              (vid) => vid.site === "YouTube" && vid.type === "Teaser"
            );
          }

          // 3. If no teaser, get the first YouTube video available
          if (!trailer) {
            trailer = data.results.find((vid) => vid.site === "YouTube");
          }

          if (trailer) {
            setVideoKey(trailer.key);
          }
        }
      } catch (err) {
        console.error("Error fetching video:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  return (
    <div className="player">
      <div className="player-back">
        <button onClick={() => navigate(-1)} className="back-btn">
          ❮ Back
        </button>
      </div>
      
      <div className="video-container">
        {loading ? (
          <div className="dummy-video">
            <p>Loading trailer...</p>
          </div>
        ) : videoKey ? (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=1&controls=1&modestbranding=1`}
            title="Movie Trailer"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="dummy-video">
            <h1>Video Not Available</h1>
            <p>Sorry, this movie does not have a trailer on YouTube.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Player;