import { Link } from "react-router-dom";

const foodItems = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    restaurant: "Burger House",
    category: "Burgers",
    price: "₹249",
    rating: "4.8",
    time: "20-25 min",
    emoji: "🍔",
  },
  {
    id: 2,
    name: "Farmhouse Pizza",
    restaurant: "Pizza Paradise",
    category: "Pizza",
    price: "₹399",
    rating: "4.7",
    time: "25-30 min",
    emoji: "🍕",
  },
  {
    id: 3,
    name: "Butter Chicken",
    restaurant: "Spice Junction",
    category: "Indian",
    price: "₹349",
    rating: "4.9",
    time: "30-35 min",
    emoji: "🍛",
  },
  {
    id: 4,
    name: "Chicken Biryani",
    restaurant: "Biryani Express",
    category: "Indian",
    price: "₹299",
    rating: "4.8",
    time: "25-30 min",
    emoji: "🍚",
  },
  {
    id: 5,
    name: "Chicken Momos",
    restaurant: "Asian Bowl",
    category: "Asian",
    price: "₹199",
    rating: "4.6",
    time: "20-25 min",
    emoji: "🥟",
  },
  {
    id: 6,
    name: "Chocolate Cake",
    restaurant: "Sweet Treats",
    category: "Desserts",
    price: "₹179",
    rating: "4.7",
    time: "15-20 min",
    emoji: "🍰",
  },
];

const categories = [
  "All",
  "Pizza",
  "Burgers",
  "Indian",
  "Asian",
  "Chicken",
  "Desserts",
];

function Explore() {
  return (
    <div className="explore-page">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="container nav-content">

          <Link to="/" className="logo">
            <span className="logo-icon">🍔</span>
            <span>
              Bite<span className="logo-highlight">Rush</span>
            </span>
          </Link>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/explore" className="active">
              Explore
            </Link>
            <Link to="/restaurants">
              Restaurants
            </Link>
            <Link to="/offers">
              Offers
            </Link>
          </div>

          <div className="nav-actions">

            <Link to="/cart" className="cart-btn">
              🛒
              <span className="cart-count">0</span>
            </Link>

            <Link to="/login" className="login-btn">
              Login
            </Link>

          </div>

        </div>
      </nav>


      {/* EXPLORE HERO */}

      <section className="explore-hero">

        <div className="container">

          <div className="explore-hero-content">

            <div>

              <p className="section-label">
                DISCOVER YOUR NEXT FAVORITE
              </p>

              <h1>
                Explore delicious
                <span> food.</span>
              </h1>

              <p>
                From cheesy pizzas to spicy biryanis,
                discover something delicious for every mood.
              </p>

            </div>

            <div className="explore-hero-food">
              🍕
            </div>

          </div>

          {/* SEARCH */}

          <div className="explore-search">

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search dishes, cuisines or restaurants..."
            />

            <button>
              Search
            </button>

          </div>

        </div>

      </section>


      {/* CATEGORY FILTER */}

      <section className="explore-content">

        <div className="container">

          <div className="category-filter">

            {categories.map((category, index) => (
              <button
                key={category}
                className={index === 0 ? "filter-active" : ""}
              >
                {category}
              </button>
            ))}

          </div>


          {/* FOOD GRID */}

          <div className="explore-heading">

            <div>

              <p className="section-label">
                HANDPICKED FOR YOU
              </p>

              <h2>
                Popular <span>choices</span>
              </h2>

            </div>

            <select className="sort-select">
              <option>Sort: Recommended</option>
              <option>Rating: High to Low</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>

          </div>


          <div className="food-grid">

            {foodItems.map((food) => (

              <div className="food-card" key={food.id}>

                <div className="food-card-image">

                  <span className="food-card-emoji">
                    {food.emoji}
                  </span>

                  <button className="food-favorite">
                    ♡
                  </button>

                </div>

                <div className="food-card-content">

                  <div className="food-card-top">

                    <h3>
                      {food.name}
                    </h3>

                    <span className="food-rating">
                      ⭐ {food.rating}
                    </span>

                  </div>

                  <p className="food-restaurant">
                    {food.restaurant}
                  </p>

                  <div className="food-details">

                    <span>
                      {food.category}
                    </span>

                    <span>
                      🛵 {food.time}
                    </span>

                  </div>

                  <div className="food-card-bottom">

                    <strong>
                      {food.price}
                    </strong>

                    <button className="add-food-btn">
                      + Add
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="container footer-content">

          <div className="footer-brand">

            <Link to="/" className="logo">

              <span className="logo-icon">
                🍔
              </span>

              Bite<span className="logo-highlight">
                Rush
              </span>

            </Link>

            <p>
              Good food. Good mood. Delivered fast.
            </p>

          </div>

          <div className="footer-links">

            <Link to="/">
              Home
            </Link>

            <Link to="/explore">
              Explore
            </Link>

            <Link to="/restaurants">
              Restaurants
            </Link>

            <Link to="/offers">
              Offers
            </Link>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 BiteRush. Made with ❤️ for food lovers.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Explore;