const restaurants = [
  {
    name: "Burger House",
    cuisine: "🍔 Burgers • Fast Food",
    rating: "4.8",
    time: "20-25 min",
    offer: "20% OFF",
    emoji: "🍔",
    className: "burger-image",
  },
  {
    name: "Pizza Paradise",
    cuisine: "🍕 Pizza • Italian",
    rating: "4.7",
    time: "25-30 min",
    offer: "30% OFF",
    emoji: "🍕",
    className: "pizza-image",
  },
  {
    name: "Spice Junction",
    cuisine: "🍛 Indian • North Indian",
    rating: "4.9",
    time: "30-35 min",
    offer: "15% OFF",
    emoji: "🍛",
    className: "indian-image",
  },
];

function TrendingRestaurants() {
  return (
    <section className="trending">

      <div className="container">

        <div className="section-heading">

          <div>
            <p className="section-label">
              POPULAR NEAR YOU
            </p>

            <h2>
              Trending <span>right now 🔥</span>
            </h2>
          </div>

          <button className="view-all">
            Explore All →
          </button>

        </div>

        <div className="restaurant-grid">

          {restaurants.map((restaurant) => (
            <article
              className="restaurant-card"
              key={restaurant.name}
            >

              <div
                className={`restaurant-image ${restaurant.className}`}
              >

                <span className="offer-badge">
                  {restaurant.offer}
                </span>

                <span className="favorite">
                  ♡
                </span>

                <div className="food-emoji">
                  {restaurant.emoji}
                </div>

              </div>

              <div className="restaurant-info">

                <h3>
                  {restaurant.name}
                </h3>

                <p className="cuisine">
                  {restaurant.cuisine}
                </p>

                <div className="restaurant-meta">

                  <span>
                    ⭐ {restaurant.rating}
                  </span>

                  <span>
                    🛵 {restaurant.time}
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}

export default TrendingRestaurants;