import { useState } from "react";

function ManageRestaurants() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const restaurants = [
    {
      id: 1,
      name: "Burger House",
      category: "Fast Food",
      cuisine: "Burgers & American",
      rating: "4.9",
      orders: "1,248",
      status: "Active",
      emoji: "🍔",
    },
    {
      id: 2,
      name: "Pizza Paradise",
      category: "Pizza",
      cuisine: "Italian & Pizza",
      rating: "4.8",
      orders: "986",
      status: "Active",
      emoji: "🍕",
    },
    {
      id: 3,
      name: "Spice Garden",
      category: "Indian",
      cuisine: "North Indian",
      rating: "4.7",
      orders: "854",
      status: "Active",
      emoji: "🍛",
    },
    {
      id: 4,
      name: "Taco Town",
      category: "Fast Food",
      cuisine: "Mexican",
      rating: "4.7",
      orders: "745",
      status: "Active",
      emoji: "🌮",
    },
    {
      id: 5,
      name: "Biryani Blues",
      category: "Indian",
      cuisine: "Biryani & Mughlai",
      rating: "4.6",
      orders: "632",
      status: "Active",
      emoji: "🍚",
    },
    {
      id: 6,
      name: "Sweet Cravings",
      category: "Desserts",
      cuisine: "Cakes & Desserts",
      rating: "4.8",
      orders: "521",
      status: "Inactive",
      emoji: "🍰",
    },
  ];

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      restaurant.cuisine
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      restaurant.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="manage-page">

      <div className="manage-header">

        <div>
          <p className="admin-greeting">
            RESTAURANT MANAGEMENT
          </p>

          <h1>
            Manage Restaurants
          </h1>

          <p className="manage-subtitle">
            Add, edit and manage restaurants
            available on BiteRush.
          </p>
        </div>

        <button className="add-restaurant-btn">
          + Add Restaurant
        </button>

      </div>


      <div className="restaurant-summary">

        <div className="restaurant-summary-card">
          <div className="restaurant-summary-icon orange">
            🍽️
          </div>

          <div>
            <strong>186</strong>
            <span>Total Restaurants</span>
          </div>
        </div>


        <div className="restaurant-summary-card">
          <div className="restaurant-summary-icon green">
            ✅
          </div>

          <div>
            <strong>172</strong>
            <span>Active</span>
          </div>
        </div>


        <div className="restaurant-summary-card">
          <div className="restaurant-summary-icon purple">
            ⭐
          </div>

          <div>
            <strong>4.7</strong>
            <span>Average Rating</span>
          </div>
        </div>


        <div className="restaurant-summary-card">
          <div className="restaurant-summary-icon pink">
            📦
          </div>

          <div>
            <strong>5.2K</strong>
            <span>Monthly Orders</span>
          </div>
        </div>

      </div>


      <div className="restaurant-management-card">

        <div className="restaurant-toolbar">

          <div className="restaurant-categories">

            {[
              "All",
              "Fast Food",
              "Pizza",
              "Indian",
              "Desserts",
            ].map((item) => (

              <button
                key={item}
                className={
                  category === item
                    ? "restaurant-category-active"
                    : ""
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
              ))}

          </div>


          <div className="restaurant-search">

            🔍

            <input
              type="text"
              placeholder="Search restaurants..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>


        <div className="restaurant-grid">{filteredRestaurants.map(
            (restaurant) => (

              <div
                className="restaurant-admin-card"
                key={restaurant.id}
              >

                <div className="restaurant-card-image">

                  <span>
                    {restaurant.emoji}
                  </span>

                  <div className="restaurant-card-actions">

                    <button title="Edit">
                      ✏️
                    </button>

                    <button title="Delete">
                      🗑️
                    </button>

                  </div>

                </div>


                <div className="restaurant-card-content">

                  <div className="restaurant-card-title">

                    <div>

                      <h3>
                        {restaurant.name}
                      </h3>

                      <p>
                        {restaurant.cuisine}
                      </p>

                    </div>

                    <span className="restaurant-rating">
                      ⭐ {restaurant.rating}
                    </span>

                  </div>


                  <div className="restaurant-card-details">

                    <span>
                      📦 {restaurant.orders} orders
                    </span>

                    <span
                      className={
                        restaurant.status === "Active"
                          ? "restaurant-active"
                          : "restaurant-inactive"
                      }
                    >
                      ● {restaurant.status}
                    </span>

                  </div>


                  <div className="restaurant-card-footer">

                    <button className="restaurant-view-btn">
                      View Details
                    </button>

                    <button className="restaurant-menu-btn">
                      Manage Menu
                    </button>

                  </div>

                </div>

              </div>

            )
          )}

        </div>


        {filteredRestaurants.length === 0 && (

          <div className="no-restaurants">

            <span>
              🔍
            </span>

            <h3>
              No restaurants found
            </h3>

            <p>
              Try searching with a different
              restaurant name or category.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default ManageRestaurants;