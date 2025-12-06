import React from "react";
import { Link } from "react-router";

function FullHeader({ onMenuClick, cart }) {
  let cartQuantity = 0;
  cart.map((item) => {
    cartQuantity += item.quantity;
  });

  return (
    <header className="site-header">
      <nav className="container main-nav">
        <Link to="/" className="logo">
          {" "}
          APPLE.{" "}
        </Link>
        <div className="nav-links">
          <Link to={"/"} className="nav-link">
            Home
          </Link>
          <Link to="/store" className="nav-link">
            {" "}
            Store{" "}
          </Link>
          <Link to={"/accessories"} className="nav-link">
            Accessories
          </Link>
          <Link to={"/support"} className="nav-link">
            Support
          </Link>
        </div>
        <div className="hamburger-cart">
          <Link to="/checkout" className="cart-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartQuantity === 0 ? <></> : <p>{cartQuantity}</p>}
          </Link>
          <div className="hamburger-menu" onClick={onMenuClick}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="24"
              height="24"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="5" width="32" height="3" rx="1" ry="1"></rect>
              <rect x="0" y="15" width="32" height="3" rx="1" ry="1"></rect>
              <rect x="0" y="25" width="32" height="3" rx="1" ry="1"></rect>
            </svg>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default FullHeader;
