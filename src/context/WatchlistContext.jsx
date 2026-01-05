import React, { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });


  const [watchedHistory, setWatchedHistory] = useState(() => {
    const saved = localStorage.getItem("watchedHistory");
    return saved ? JSON.parse(saved) : [];
  });

 
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem("watchedHistory", JSON.stringify(watchedHistory));
  }, [watchedHistory]);


  const addToWatchlist = (movie) => {
    if (!watchlist.some((m) => m.id === movie.id)) {
      setWatchlist((prev) => [...prev, movie]);
    }
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((m) => m.id !== id));
  };


  const addToWatchedHistory = (movie) => {
    setWatchedHistory((prev) => {
      const filtered = prev.filter((m) => m.id !== movie.id);

      return [
        {
          ...movie,
          watchedAt: Date.now(), 
        },
        ...filtered,
      ];
    });
  };

  const clearWatchedHistory = () => {
    setWatchedHistory([]);
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,

        watchedHistory,
        addToWatchedHistory,
        clearWatchedHistory,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => useContext(WatchlistContext);
