import { useEffect, useState } from "react";

function ManageOffers() {
  const [offers, setOffers] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showForm, setShowForm] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      discount: "",
      code: "",
    });


  // GET ALL OFFERS

  const fetchOffers = async () => {
    try {
      setLoading(true);

      const response =
        await fetch(
          "http://localhost:5000/api/offers"
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to fetch offers"
        );
      }

      setOffers(
        data.offers ||
        data.data ||
        []
      );

    } catch (error) {

      console.error(
        "Fetch Offers Error:",
        error
      );

      alert(
        "Failed to load offers."
      );

    } finally {

      setLoading(false);

    }
  };


  // LOAD OFFERS

  useEffect(() => {

    fetchOffers();

  }, []);


  // HANDLE INPUT

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  // ADD OFFER

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response =
        await fetch(
          "http://localhost:5000/api/offers",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              formData
            ),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.message ||
            "Failed to add offer"
        );

      }

      alert(
        "Offer added successfully!"
      );

      setFormData({
        title: "",
        description: "",
        discount: "",
        code: "",
      });

      setShowForm(false);

      fetchOffers();

    } catch (error) {

      console.error(
        "Add Offer Error:",
        error
      );

      alert(
        error.message
      );

    }

  };
  const deleteOffer = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this offer?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const response =
        await fetch(
          `http://localhost:5000/api/offers/${id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.message ||
            "Failed to delete offer"
        );

      }

      alert(
        "Offer deleted successfully!"
      );

      fetchOffers();

    } catch (error) {

      console.error(
        "Delete Offer Error:",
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
            OFFER MANAGEMENT
          </p>

          <h1>
            Manage Offers
          </h1>

          <p className="manage-subtitle">
            Create and manage promotional
            offers on BiteRush.
          </p>

        </div>


        <div>

          <button
            className="manage-refresh-btn"
            onClick={
              fetchOffers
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
            + Add Offer
          </button>

        </div>

      </div>


      {/* ADD OFFER FORM */}

      {showForm && (

        <div className="manage-card">

          <h2>
            Create New Offer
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
                  Offer Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Welcome Offer"
                  value={
                    formData.title
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Offer Code
                </label>

                <input
                  type="text"
                  name="code"
                  placeholder="e.g. WELCOME50"
                  value={
                    formData.code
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
                  Discount
                </label>

                <input
                  type="text"
                  name="discount"
                  placeholder="e.g. 50% OFF"
                  value={
                    formData.discount
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  placeholder="Enter offer description"
                  value={
                    formData.description
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

            </div>


            <button
              type="submit"
              className="checkout-btn"
            >
              Create Offer →
            </button>

          </form>

        </div>

      )}
      <div className="manage-card">

        <div className="manage-toolbar">

          <div>

            <h2>
              All Offers
            </h2>

            <p className="manage-subtitle">
              {offers.length}
              {" "}
              offers available
            </p>

          </div>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="manage-empty">

            <h3>
              Loading offers...
            </h3>

            <p>
              Please wait.
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading &&
          offers.length === 0 && (

            <div className="manage-empty">

              <span>
                🎟️
              </span>

              <h3>
                No offers found
              </h3>

              <p>
                Create your first offer
                to get started.
              </p>

            </div>

          )}


        {/* OFFERS GRID */}

        {!loading &&
          offers.length > 0 && (

            <div className="restaurant-admin-grid">

              {offers.map(
                (offer) => (

                  <div
                    className="restaurant-admin-card"
                    key={
                      offer._id
                    }
                  >

                    <div className="restaurant-admin-image">
                      🎟️
                    </div>


                    <div className="restaurant-admin-info">

                      <div className="restaurant-title-row">

                        <h3>
                          {
                            offer.title
                          }
                        </h3>

                        <strong>
                          {
                            offer.discount
                          }
                        </strong>

                      </div>


                      <p>
                        {
                          offer.description
                        }
                      </p>


                      <p>
                        🏷️ Code:
                        {" "}
                        <strong>
                          {
                            offer.code
                          }
                        </strong>
                      </p>


                      <div className="restaurant-admin-actions">

                        <button
                          className="manage-action-btn"
                          onClick={() =>
                            deleteOffer(
                              offer._id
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

export default ManageOffers;