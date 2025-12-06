import React from "react";
import { Link } from "react-router";

function Navigations({ onMenuClick, isOpen }) {
  return (
    <nav className={`second-container second-nav ${isOpen ? "active" : ""}`}>
      <div className="close-btn-div">
        <button onClick={onMenuClick}>
          <img
            src="https://static.thenounproject.com/png/966928-200.png"
            alt="close"
          />
        </button>
      </div>
      <div className="second-nav-links">
        <Link to={"/"} className="nav-link second" onClick={onMenuClick}>
          Home
        </Link>
        <Link to="/store" className="nav-link second" onClick={onMenuClick}>
          {" "}
          Store{" "}
        </Link>
        <Link
          to={"/accessories"}
          className="nav-link second"
          onClick={onMenuClick}
        >
          Accessories
        </Link>
        <Link to={"/support"} className="nav-link second" onClick={onMenuClick}>
          Support
        </Link>
      </div>
    </nav>
  );
}

export default Navigations;
