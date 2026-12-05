
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            🌿 100% Fresh & Healthy
          </span>

          <h1>
            Fresh Groceries
            <span> Delivered To Your Doorstep!</span>
          </h1>

          <p>
            Shop fresh fruits, vegetables and dairy products.
            Quality groceries at affordable prices.
            Freshness delivered to your home!
          </p>

          <Link to="/products">
            <button className="shop-btn">
              Shop Now 🛒
            </button>
          </Link>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Fresh groceries"
          />
        </div>

      </section>

      <section className="features">

        <div className="feature-card">
          <div className="feature-icon">🥬</div>
          <h3>Fresh Products</h3>
          <p>Fresh quality groceries every day.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Quick delivery to your doorstep.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💚</div>
          <h3>Best Prices</h3>
          <p>Shop quality products at best prices.</p>
        </div>

      </section>

      <section className="home-bottom">
        <h2>Eat Fresh. Stay Healthy. 💚</h2>
        <p>Your daily groceries are just one click away.</p>
        <Link to="/products">
          <button className="shop-btn">Explore Products</button>
        </Link>
      </section>

    </div>
  );
}

export default Home;
