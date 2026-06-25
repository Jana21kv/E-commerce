import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>Shop Smart, Live Better.</h1>

        <p>
          Discover the latest electronics, fashion,
          accessories and much more at the best prices.
        </p>

        <div className="hero-buttons">
          <Link to="/products">
            <button className="shop-btn">
              Shop Now
            </button>
          </Link>

          <Link to="/about">
            <button className="learn-btn">
              Learn More
            </button>
          </Link>
        </div>

      </div>

    </section>
  );
}

export default Hero;