function Hero() {
  return (
    <section className="hero">

      <div className="container hero-content">

        <div className="hero-text">

          <div className="hero-badge">
            🔥 Delicious food, delivered fast
          </div>

          <h1>
            What's your
            <span> craving </span>
            today?
          </h1>

          <p>
            Discover delicious food from the best restaurants
            around you and get it delivered straight to your door.
          </p>

          <div className="search-box">

            <span className="search-icon">🔍</span>

            <input
              type="text"
              placeholder="Search for pizza, burger, biryani..."
            />

            <button>
              Search
            </button>

          </div>

          <div className="hero-buttons">

            <button className="primary-btn">
              Explore Food →
            </button>

            <button className="secondary-btn">
              View Restaurants
            </button>

          </div>

        </div>

        <div className="hero-visual">

          <div className="floating-card card-one">
            ⭐ 4.9 Rating
          </div>

          <div className="floating-card card-two">
            🚴 25 min delivery
          </div>

          <div className="hero-circle">
            <div className="hero-food">
              🍔
            </div>
          </div>

          <div className="food-decoration decoration-one">
            🍕
          </div>

          <div className="food-decoration decoration-two">
            🍟
          </div>

          <div className="food-decoration decoration-three">
            🥤
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;