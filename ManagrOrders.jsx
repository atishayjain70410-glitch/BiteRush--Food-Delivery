import { useEffect, useState } from "react";

function ManageOrders() {

  const [orders, setOrders] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);


  // FETCH ORDERS

  const fetchOrders = async () => {

    try {

      setLoading(true);

      const response =
        await fetch(
          "http://localhost:5000/api/orders"
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          "Failed to fetch orders"
        );
      }

      setOrders(
        data.orders || []
      );

    } catch (error) {

      console.error(
        "Orders Error:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  // LOAD ORDERS

  useEffect(() => {

    fetchOrders();

  }, []);


  // FILTER + SEARCH

  const filteredOrders =
    orders.filter(
      (order) => {

        const matchesFilter =
          filter === "All" ||
          order.orderStatus ===
            filter;

        const searchText =
          search.toLowerCase();

        const matchesSearch =
          order.customerName
            ?.toLowerCase()
            .includes(searchText) ||

          order._id
            ?.toLowerCase()
            .includes(searchText);

        return (
          matchesFilter &&
          matchesSearch
        );

      }
    );
    // UPDATE ORDER STATUS

  const updateStatus = async (
    orderId,
    newStatus
  ) => {

    try {

      const response =
        await fetch(
          `http://localhost:5000/api/orders/${orderId}/status`,
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              orderStatus:
                newStatus,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          "Failed to update status"
        );
      }

      // Update order in UI

      setOrders(
        (previousOrders) =>
          previousOrders.map(
            (order) =>
              order._id === orderId
                ? {
                    ...order,
                    orderStatus:
                      newStatus,
                  }
                : order
          )
      );

    } catch (error) {

      console.error(
        "Update Status Error:",
        error
      );

      alert(
        "Failed to update order status"
      );

    }

  };


  // DELETE ORDER

  const deleteOrder = async (
    orderId
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this order?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const response =
        await fetch(
          `http://localhost:5000/api/orders/${orderId}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          "Failed to delete order"
        );
      }

      // Remove from UI

      setOrders(
        (previousOrders) =>
          previousOrders.filter(
            (order) =>
              order._id !== orderId
          )
      );

      alert(
        "Order deleted successfully"
      );

    } catch (error) {

      console.error(
        "Delete Order Error:",
        error
      );

      alert(
        "Failed to delete order"
      );

    }

  };

  return (
    <div className="manage-page">

      {/* HEADER */}

      <div className="manage-header">

        <div>
          <p className="admin-greeting">
            ORDER MANAGEMENT
          </p>

          <h1>
            Manage Orders
          </h1>

          <p className="manage-subtitle">
            Track and manage all customer
            orders from one place.
          </p>
        </div>


        <button
          className="manage-refresh-btn"
          onClick={fetchOrders}
        >
          🔄 Refresh
        </button>

      </div>


      {/* SUMMARY CARDS */}

      <div className="order-summary-cards">

        <div className="order-summary-card">
          <span>📦</span>

          <div>
            <strong>
              {orders.length}
            </strong>

            <p>
              Total Orders
            </p>
          </div>
        </div>


        <div className="order-summary-card">
          <span>⏳</span>

          <div>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.orderStatus ===
                    "Preparing"
                ).length
              }
            </strong>

            <p>
              Preparing
            </p>
          </div>
        </div>


        <div className="order-summary-card">
          <span>🛵</span>

          <div>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.orderStatus ===
                    "On the way"
                ).length
              }
            </strong>

            <p>
              On the Way
            </p>
          </div>
        </div>


        <div className="order-summary-card">
          <span>✅</span>

          <div>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.orderStatus ===
                    "Delivered"
                ).length
              }
            </strong>

            <p>
              Delivered
            </p>
          </div>
        </div>

      </div>


      {/* MAIN CARD */}

      <div className="manage-card">

        {/* TOOLBAR */}

        <div className="manage-toolbar">

          <div className="order-filters">

            {[
              "All",
              "Placed",
              "Preparing",
              "On the way",
              "Delivered",
              "Cancelled",
            ].map(
              (item) => (

                <button
                  key={item}
                  className={
                    filter === item
                      ? "filter-active"
                      : ""
                  }
                  onClick={() =>
                    setFilter(item)
                  }
                >
                  {item}
                </button>

              )
            )}

          </div>


          {/* SEARCH */}

          <div className="order-search">

            🔍

            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

        </div>


        {/* LOADING */}

        {loading ? (

          <div className="empty-cart">
            <h3>
              Loading orders...
            </h3>
          </div>

        ) : (

          <div className="manage-table-wrapper">

            <table className="manage-table">

              <thead>

                <tr>
                  <th>
                    Order
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Phone
                  </th>

                  <th>
                    Items
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>
                </tr>

              </thead>


              <tbody>

                {filteredOrders.length > 0 ? (

                  filteredOrders.map(
                    (order) => (

                      <tr
                        key={
                          order._id
                        }
                      >

                        {/* ORDER ID */}

                        <td>

                          <strong>
                            #
                            {order._id.slice(
                              -6
                            )}
                          </strong>

                        </td>


                        {/* CUSTOMER */}

                        <td>

                          {order.customerName}

                        </td>


                        {/* PHONE */}

                        <td>

                          {order.phone}

                        </td>


                        {/* ITEMS */}

                        <td>

                          <span className="order-items">

                            {order.items
                              ?.map(
                                (item) =>
                                  `${item.quantity}x ${item.name}`
                              )
                              .join(
                                ", "
                              )}

                          </span>

                        </td>


                        {/* AMOUNT */}

                        <td>

                          <strong>
                            ₹
                            {
                              order.totalAmount
                            }
                          </strong>

                        </td>


                        {/* STATUS */}

                        <td>

                          <select
                            value={
                              order.orderStatus
                            }
                            onChange={(e) =>
                              updateStatus(
                                order._id,
                                e.target.value
                              )
                            }
                            className="order-status-select"
                          >

                            <option value="Placed">
                              Placed
                            </option>

                            <option value="Preparing">
                              Preparing
                            </option>

                            <option value="On the way">
                              On the way
                            </option>

                            <option value="Delivered">
                              Delivered
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>

                          </select>

                        </td>


                        {/* DELETE */}

                        <td>

                          <button
                            className="manage-action-btn"
                            onClick={() =>
                              deleteOrder(
                                order._id
                                )
                            }
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="7"
                      style={{
                        textAlign:
                          "center",
                        padding:
                          "40px",
                      }}
                    >
                      No orders found.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default ManageOrders;