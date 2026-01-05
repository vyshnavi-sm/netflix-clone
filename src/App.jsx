import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import Player from "./pages/Player/Player";
import MovieDetail from "./pages/MovieDetail/MovieDetail";
import Watchlist from "./pages/Watchlist/Watchlist";


const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
      <Route path="/home" element={user ? <Home /> : <Navigate to="/" />} />
      <Route path="/player/:id" element={user ? <Player /> : <Navigate to="/" />} />
      <Route path="/movie/:id" element={user ? <MovieDetail /> : <Navigate to="/" />} />
      <Route path="/watchlist" element={<Watchlist />} />

    </Routes>
  );
};

export default App;

