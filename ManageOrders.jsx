import { useEffect, useState } from "react";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/orders"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to fetch orders"
        );
      }

      setOrders(data.orders || []);

    } catch (error) {
      console.error(
        "Fetch Orders Error:",
        error
      );

      alert(
        "Failed to load orders."
      );

    } finally {
      setLoading(false);
    }
  };


  // Load orders when page opens
  useEffect(() => {
    fetchOrders();
  }, []);


  // Update order status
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

      alert(
        "Order status updated successfully!"
      );

      fetchOrders();

    } catch (error) {
      console.error(
        "Update Status Error:",
        error
      );

      alert(
        "Failed to update order status."
      );
    }
  };


  // Filter orders
  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter(
          (order) =>
            order.orderStatus ===
            filter
        );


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

          <span>
            📦
          </span>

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

          <span>
            ⏳
          </span>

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

          <span>
            🛵
          </span>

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

          <span>
            ✅
          </span>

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
      {/* ORDERS TABLE CARD */}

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

        </div>


        {/* LOADING */}

        {loading && (

          <div className="manage-empty">

            <h3>
              Loading orders...
            </h3>

            <p>
              Please wait while we fetch
              orders from the server.
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading &&
          filteredOrders.length === 0 && (

            <div className="manage-empty">

              <span>
                📦
              </span>

              <h3>
                No orders found
              </h3>

              <p>
                There are no orders in this
                category yet.
              </p>

            </div>

          )}


        {/* TABLE */}

        {!loading &&
          filteredOrders.length > 0 && (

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
                      Payment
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

                  {filteredOrders.map(
                    (order) => (

                      <tr
                        key={
                          order._id
                        }
                      >

                        <td>

                          <strong>
                            #
                            {order._id.slice(
                              -6
                            )}
                          </strong>

                        </td>


                        <td>

                          <strong>
                            {
                              order.customerName
                            }
                          </strong>

                        </td>


                        <td>

                          {order.phone}

                        </td>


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


                        <td>

                          <strong>
                            ₹
                            {
                              order.totalAmount
                            }
                          </strong>

                        </td>
                        <td>

                          <span>
                            {
                              order.paymentMethod
                            }
                          </span>

                        </td>


                        <td>

                          <span
                            className={`order-status ${order.orderStatus
                              ?.toLowerCase()
                              .replaceAll(
                                " ",
                                "-"
                              )}`}
                          >
                            {
                              order.orderStatus
                            }
                          </span>

                        </td>
                        <td>

                          <select
                            className="order-status-select"
                            value={
                              order.orderStatus
                            }
                            onChange={(
                              e
                            ) =>
                              updateStatus(
                                order._id,
                                e.target.value
                              )
                            }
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

                      </tr>

                    )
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