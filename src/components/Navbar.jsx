import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    alert("Are you sure you want to logout?");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4 sticky-top">
      <div className="container-fluid">
        {/* Brand */}
        <NavLink className="navbar-brand fw-bold fs-3 text-primary" to="/">
          🎟️ Audiify
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-2">
              <NavLink className="nav-link fw-semibold" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item mx-2">
              <NavLink className="nav-link fw-semibold" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item mx-2">
              <NavLink className="nav-link fw-semibold" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item mx-2">
              <span
                role="button"
                onClick={handleProfileClick}
                className="nav-link fw-semibold"
              >
                Logout  
              </span>
            </li>
            {/* Optional Call-to-Action Button */}
            
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
