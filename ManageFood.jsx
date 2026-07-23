import { useEffect, useState } from "react";

function ManageFood() {
  const [foods, setFoods] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showForm, setShowForm] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      description: "",
      price: "",
      category: "",
      restaurant: "",
    });


  // GET ALL FOOD

  const fetchFoods = async () => {
    try {
      setLoading(true);

      const response =
        await fetch(
          "http://localhost:5000/api/food"
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to fetch food"
        );
      }

      setFoods(
        data.foods ||
        data.data ||
        []
      );

    } catch (error) {

      console.error(
        "Fetch Food Error:",
        error
      );

      alert(
        "Failed to load food items."
      );

    } finally {

      setLoading(false);

    }
  };


  // LOAD FOOD

  useEffect(() => {

    fetchFoods();

  }, []);


  // INPUT CHANGE

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  // ADD FOOD

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response =
        await fetch(
          "http://localhost:5000/api/food",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              ...formData,
              price: Number(
                formData.price
              ),
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.message ||
            "Failed to add food"
        );

      }

      alert(
        "Food item added successfully!"
      );

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        restaurant: "",
      });

      setShowForm(false);

      fetchFoods();

    } catch (error) {

      console.error(
        "Add Food Error:",
        error
      );

      alert(
        error.message
      );

    }

  };
  const deleteFood = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this food item?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const response =
        await fetch(
          `http://localhost:5000/api/food/${id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.message ||
            "Failed to delete food"
        );

      }

      alert(
        "Food item deleted successfully!"
      );

      fetchFoods();

    } catch (error) {

      console.error(
        "Delete Food Error:",
        error
      );

      alert(
        error.message
      );

    }

  };


  return (

    <div className="manage-page">

      {/* HEADER */}

      <div className="manage-header">

        <div>

          <p className="admin-greeting">
            FOOD MANAGEMENT
          </p>

          <h1>
            Manage Food
          </h1>

          <p className="manage-subtitle">
            Add and manage food items
            available on BiteRush.
          </p>

        </div>


        <div>

          <button
            className="manage-refresh-btn"
            onClick={
              fetchFoods
            }
          >
            🔄 Refresh
          </button>


          <button
            className="manage-add-btn"
            onClick={() =>
              setShowForm(
                !showForm
              )
            }
          >
            + Add Food
          </button>

        </div>

      </div>


      {/* ADD FOOD FORM */}

      {showForm && (

        <div className="manage-card">

          <h2>
            Add New Food Item
          </h2>


          <form
            className="restaurant-form"
            onSubmit={
              handleSubmit
            }
          >

            <div className="form-grid">

              <div className="form-group">

                <label>
                  Food Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter food name"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  placeholder="e.g. Pizza, Burger"
                  value={
                    formData.category
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

            </div>


            <div className="form-grid">

              <div className="form-group">

                <label>
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  value={
                    formData.price
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>
              <div className="form-group">

                <label>
                  Restaurant
                </label>

                <input
                  type="text"
                  name="restaurant"
                  placeholder="Enter restaurant"
                  value={
                    formData.restaurant
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label>
                Description
              </label>

              <textarea
                name="description"
                placeholder="Enter food description"
                value={
                  formData.description
                }
                onChange={
                  handleChange
                }
                rows="4"
              />

            </div>


            <button
              type="submit"
              className="checkout-btn"
            >
              Add Food →
            </button>

          </form>

        </div>

      )}
      {/* FOOD LIST */}

      <div className="manage-card">

        <div className="manage-toolbar">

          <div>

            <h2>
              All Food Items
            </h2>

            <p className="manage-subtitle">
              {foods.length}
              {" "}
              food items available
            </p>

          </div>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="manage-empty">

            <h3>
              Loading food items...
            </h3>

            <p>
              Please wait.
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading &&
          foods.length === 0 && (

            <div className="manage-empty">

              <span>
                🍔
              </span>

              <h3>
                No food items found
              </h3>

              <p>
                Add your first food item
                to get started.
              </p>

            </div>

          )}


        {/* FOOD GRID */}

        {!loading &&
          foods.length > 0 && (

            <div className="restaurant-admin-grid">

              {foods.map(
                (food) => (

                  <div
                    className="restaurant-admin-card"
                    key={
                      food._id
                    }
                  >

                    <div className="restaurant-admin-image">
                      🍽️
                    </div>


                    <div className="restaurant-admin-info">

                      <div className="restaurant-title-row">

                        <h3>
                          {
                            food.name
                          }
                        </h3>

                        <strong>
                          ₹
                          {
                            food.price
                          }
                        </strong>

                      </div>


                      <p>
                        {
                          food.category
                        }
                      </p>


                      <p>
                        🏪
                        {" "}
                        {
                          typeof food.restaurant ===
                          "object"
                            ? food.restaurant.name
                            : food.restaurant
                        }
                      </p>


                      <p>
                        {
                          food.description
                        }
                      </p>


                      <div className="restaurant-admin-actions">

                        <button
                          className="manage-action-btn"
                          onClick={() =>
                            deleteFood(
                              food._id
                            )
                          }
                        >
                          🗑️ Delete
                        </button>

                      </div>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

      </div>

    </div>

  );
}

export default ManageFood;