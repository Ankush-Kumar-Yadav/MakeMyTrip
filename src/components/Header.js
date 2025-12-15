import React, { useState } from "react";
import "../styles/Header.css";
import {
  HomeIcon,
  BriefcaseIcon,
  SuitcaseIcon,
  UserIcon,
} from "./Icons";

const Header = ({ onLoginClick }) => {
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* LOGO */}
        <div className="header-left">
          <div className="logo">
            <span className="logo-text">
              make <span className="logo-my">my</span> trip
            </span>
          </div>
        </div>

        {/* HAMBURGER (MOBILE) */}
        <div
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
        </div>

        {/* NAV */}
        <ul className={`header-nav ${menuOpen ? "open" : ""}`}>
          <li className="nav-item">
            <a href="#list-property" className="nav-link">
              <span className="nav-icon">
                <HomeIcon className="icon-svg" />
              </span>
              <span>List Your Property</span>
            </a>
          </li>

          <li className="nav-item">
            <a href="#mybiz" className="nav-link">
              <span className="nav-icon">
                <BriefcaseIcon className="icon-svg" />
              </span>
              <span>myBiz Business Travel</span>
            </a>
          </li>

          <li className="nav-item">
            <a href="#my-trips" className="nav-link">
              <span className="nav-icon">
                <SuitcaseIcon className="icon-svg" />
              </span>
              <span>My Trips</span>
            </a>
          </li>

          {/* LOGIN */}
          <li
            className="nav-item login-item"
            onMouseEnter={() => setShowLoginDropdown(true)}
            onMouseLeave={() => setShowLoginDropdown(false)}
          >
            <a
              href="#login"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onLoginClick();
                setMenuOpen(false);
              }}
            >
              <span className="nav-icon">
                <UserIcon className="icon-svg" />
              </span>
              <span>Login / Signup</span>
              <span className="dropdown-arrow">▼</span>
            </a>

            {showLoginDropdown && (
              <div className="login-dropdown">
                <div
                  className="dropdown-item"
                  onClick={onLoginClick}
                >
                  Login
                </div>
                <div className="dropdown-item">Sign Up</div>
              </div>
            )}
          </li>

          {/* LANGUAGE */}
          <li className="nav-item">
            <a href="#currency" className="nav-link">
              <span>INR</span>
              <span className="separator">|</span>
              <span>English</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
