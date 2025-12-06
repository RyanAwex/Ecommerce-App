import { Link } from "react-router";
import "./Release.css";

function Release() {
  return (
    <section className="hero">
      <img src="/images/release-watch.jpg" alt="APPLE Watch" />
      <div className="container">
        <div className="hero-content">
          <p className="hero-subtitle">New Release</p>
          <h1 className="hero-title">APPLE WATCH</h1>
          <h2 className="hero-description">
            Experience seamless connection and timeless design, all from your
            wrist.
          </h2>
          <div className="hero-buttons">
            <Link
              to={"/product/ade4a83c-ddb4-471d-916e-17aa5a341b4c"}
              className="btn btn-primary"
            >
              {" "}
              Buy Now{" "}
            </Link>
            <a href="#products" className="btn btn-secondary">
              {" "}
              Learn More{" "}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Release;
