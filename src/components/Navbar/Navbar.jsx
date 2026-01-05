import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/Netflix_Logo_RGB.png";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import profile_img from "../../assets/netflix-profile-pictures-1000-x-1000-88wkdmjrorckekha.webp";

import { useAuth } from "../../context/AuthContext";
import { useWatchlist } from "../../context/WatchlistContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  const { logout } = useAuth();
  const { watchlist } = useWatchlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`navbar ${scrolled ? "black" : ""}`}>
      {/* LEFT */}
      <div className="navbar-left">
        <img src={logo} alt="Netflix" onClick={() => navigate("/")} />

        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>

          {/* MY LIST */}
          <li onClick={() => navigate("/watchlist")}>
            My List
            {watchlist.length > 0 && (
              <span className="watchlist-count">{watchlist.length}</span>
            )}
          </li>

          <li>Browse By Languages</li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <SearchIcon className="icons" />
        <p>Children</p>
        <NotificationsIcon className="icons" />

        {/* PROFILE */}
        <div className="navbar-profile" tabIndex="0">
          <img src={profile_img} alt="Profile" className="profile" />
          <ArrowDropDownIcon className="profile" />

          <div className="dropdown">
            <p
              onClick={async () => {
                await logout();
                navigate("/");
              }}
            >
              Sign out of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
