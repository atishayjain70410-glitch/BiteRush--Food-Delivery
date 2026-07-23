import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const cuisines = [
  "All",
  "Pizza",
  "Burgers",
  "Indian",
  "Chinese",
  "Healthy",
  "Desserts",
];

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [selectedCuisine, setSelectedCuisine] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Recommended");


  // FETCH RESTAURANTS FROM BACKEND

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/restaurants"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to fetch restaurants"
          );
        }

        setRestaurants(
          data.restaurants || data
        );

      } catch (error) {
        console.error(
          "Restaurant Fetch Error:",
          error
        );

        setError(
          "Unable to load restaurants."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);


  // SEARCH + FILTER

  const filteredRestaurants =
    restaurants
      .filter((restaurant) => {

        const searchText =
          search.toLowerCase();

        const matchesSearch =
          restaurant.name
            ?.toLowerCase()
            .includes(searchText) ||
          restaurant.cuisine
            ?.toLowerCase()
            .includes(searchText);

        const matchesCuisine =
          selectedCuisine === "All" ||
          restaurant.cuisine
            ?.toLowerCase()
            .includes(
              selectedCuisine.toLowerCase()
            );

        return (
          matchesSearch &&
          matchesCuisine
        );
      });


  // SORT

  if (sortBy === "Rating: High to Low") {
    filteredRestaurants.sort(
      (a, b) =>
        Number(b.rating || 0) -
        Number(a.rating || 0)
    );
  }

  if (sortBy === "Delivery Time") {
    filteredRestaurants.sort(
      (a, b) =>
        Number(a.deliveryTime || 0) -
        Number(b.deliveryTime || 0)
    );
  }

  if (sortBy === "Price: Low to High") {
    filteredRestaurants.sort(
      (a, b) =>
        Number(a.price || 0) -
        Number(b.price || 0)
    );
  }

  return (
    <div className="restaurants-page">
      {/* NAVBAR */}

      <nav className="navbar">

        <div className="container nav-content">

          <Link
            to="/"
            className="logo"
          >

            <span className="logo-icon">
              🍔
            </span>

            <span>
              Bite
              <span className="logo-highlight">
                Rush
              </span>
            </span>

          </Link>


          <div className="nav-links">

            <Link to="/">
              Home
            </Link>

            <Link to="/explore">
              Explore
            </Link>

            <Link
              to="/restaurants"
              className="active"
            >
              Restaurants
            </Link>

            <Link to="/offers">
              Offers
            </Link>

          </div>


          <div className="nav-actions">

            <Link
              to="/cart"
              className="cart-btn"
            >
              🛒

              <span className="cart-count">
                0
              </span>

            </Link>

            <Link
              to="/login"
              className="login-btn"
            >
              Login
            </Link>

          </div>

        </div>

      </nav>


      {/* RESTAURANTS HERO */}

      <section className="restaurants-hero">

        <div className="container">

          <div className="restaurants-hero-content">

            <div className="restaurants-hero-text">

              <p className="section-label">
                FIND YOUR FAVORITE
              </p>

              <h1>
                Discover the
                <span>
                  {" "}best restaurants.
                </span>
              </h1>

              <p>
                Explore top-rated restaurants near you
                and get your favorite meals delivered
                straight to your door.
              </p>

            </div>


            <div className="restaurants-hero-visual">

              <div className="hero-restaurant-emoji">
                🏪
              </div>

              <span className="restaurant-floating one">
                🍕
              </span>

              <span className="restaurant-floating two">
                🍔
              </span>

              <span className="restaurant-floating three">
                🍜
              </span>

            </div>

          </div>


          {/* SEARCH */}

          <div className="restaurant-search">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search restaurants or cuisines..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <button
              type="button"
              onClick={() => {
                console.log(
                  "Searching for:",
                  search
                );
              }}
            >
              Search
            </button>

          </div>

        </div>

      </section>


      {/* RESTAURANTS CONTENT */}

      <section className="restaurants-content">

        <div className="container">

          {/* FILTERS */}

          <div className="restaurant-filters">

            <div className="cuisine-filters">

              {cuisines.map(
                (cuisine) => (

                  <button
                    key={cuisine}
                    className={
                      selectedCuisine === cuisine
                        ? "cuisine-active"
                        : ""
                    }
                    onClick={() =>
                      setSelectedCuisine(
                        cuisine
                      )
                    }
                  >
                    {cuisine}
                  </button>

                )
              )}

            </div>


            <select
              className="restaurant-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
            >

              <option>
                Recommended
              </option>

              <option>
                Rating: High to Low
              </option>

              <option>
                Delivery Time
              </option>

              <option>
                Price: Low to High
              </option>

            </select>

          </div>
          {/* SECTION HEADING */}

          <div className="restaurant-section-heading">

            <div>

              <p className="section-label">
                TOP PICKS FOR YOU
              </p>

              <h2>
                Popular
                <span>
                  {" "}restaurants
                </span>
              </h2>

            </div>

            <p className="restaurant-count">

              {loading
                ? "Loading restaurants..."
                : `${filteredRestaurants.length} restaurants available`}

            </p>

          </div>


          {/* LOADING */}

          {loading && (

            <div className="restaurant-loading">

              <h3>
                Loading restaurants...
              </h3>

              <p>
                Please wait while we fetch
                restaurants for you.
              </p>

            </div>

          )}


          {/* ERROR */}

          {!loading && error && (

            <div className="restaurant-error">

              <h3>
                Something went wrong
              </h3>

              <p>
                {error}
              </p>

              <button
                onClick={() =>
                  window.location.reload()
                }
              >
                Try Again
              </button>

            </div>

          )}


          {/* RESTAURANT GRID */}

          {!loading &&
            !error &&
            filteredRestaurants.length > 0 && (

              <div className="restaurant-page-grid">

                {filteredRestaurants.map(
                  (restaurant) => (

                    <div
                      className="restaurant-page-card"
                      key={restaurant._id}
                    >

                      {/* RESTAURANT IMAGE */}

                      <div
                        className={`restaurant-page-image ${
                          restaurant.color ||
                          "restaurant-orange"
                        }`}
                      >

                        <span className="restaurant-offer">

                          {restaurant.offer ||
                            "SPECIAL OFFER"}

                        </span>


                        <button
                          className="restaurant-heart"
                          type="button"
                        >
                          ♡
                        </button>


                        <span className="restaurant-big-emoji">

                          {restaurant.emoji ||
                            "🍽️"}

                        </span>

                      </div>


                      {/* RESTAURANT INFO */}

                      <div className="restaurant-page-info">

                        <div className="restaurant-title-row">

                          <h3>
                            {restaurant.name}
                          </h3>

                          <span className="restaurant-rating">

                            ⭐{" "}

                            {restaurant.rating ||
                              "4.5"}

                          </span>

                        </div>


                        <p className="restaurant-cuisine">

                          {restaurant.cuisine ||
                            "Indian • Fast Food"}

                        </p>


                        <div className="restaurant-meta-row">

                          <span>
                            🛵{" "}

                            {restaurant.time ||
                              `${restaurant.deliveryTime || 30} min`}
                          </span>

                          <span>

                            {restaurant.price ||
                              "₹₹"}

                          </span>

                        </div>


                        <button
                          className="view-menu-btn"
                          type="button"
                        >
                          View Menu

                          <span>
                            →
                          </span>

                        </button>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}


          {/* NO RESTAURANTS FOUND */}

          {!loading &&
            !error &&
            filteredRestaurants.length === 0 && (

              <div className="restaurant-empty">

                <div>
                  🍽️
                </div>

                <h3>
                  No restaurants found
                </h3>

                <p>
                  Try searching for another
                  restaurant or cuisine.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCuisine("All");
                  }}
                >
                  Clear Filters
                </button>

              </div>

            )}

        </div>

      </section>
      {/* FOOTER */}

      <footer className="footer">

        <div className="container footer-content">

          <div className="footer-brand">

            <Link
              to="/"
              className="logo"
            >

              <span className="logo-icon">
                🍔
              </span>

              Bite
              <span className="logo-highlight">
                Rush
              </span>

            </Link>

            <p>
              Good food. Good mood.
              Delivered fast.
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
            © 2026 BiteRush.
            Made with ❤️ for food lovers.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Restaurants;