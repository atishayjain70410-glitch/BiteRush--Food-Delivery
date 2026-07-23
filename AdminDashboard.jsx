import {
  Link,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);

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
        "Dashboard Orders Error:",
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
  const [customers, setCustomers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [foodItems, setFoodItems] = useState([]);

  // FETCH ALL DASHBOARD DATA

  const fetchDashboardData = async () => {

    try {

      setLoading(true);

      const [
        ordersResponse,
        customersResponse,
        restaurantsResponse,
        foodResponse,
      ] = await Promise.all([

        fetch(
          "http://localhost:5000/api/orders"
        ),

        fetch(
          "http://localhost:5000/api/auth/users"
        ),

        fetch(
          "http://localhost:5000/api/restaurants"
        ),

        fetch(
          "http://localhost:5000/api/food"
        ),

      ]);


      const ordersData =
        await ordersResponse.json();

      const customersData =
        await customersResponse.json();

      const restaurantsData =
        await restaurantsResponse.json();

      const foodData =
        await foodResponse.json();


      setOrders(
        ordersData.orders ||
        ordersData.data ||
        []
      );


      setCustomers(
        customersData.users ||
        customersData.customers ||
        customersData.data ||
        []
      );


      setRestaurants(
        restaurantsData.restaurants ||
        restaurantsData.data ||
        []
      );


      setFoodItems(
        foodData.food ||
        foodData.foodItems ||
        foodData.data ||
        []
      );


    } catch (error) {

      console.error(
        "Dashboard Error:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  // LOAD DATA

  useEffect(() => {

    fetchDashboardData();

  }, []);
  // TOTAL REVENUE

  const totalRevenue =
    orders.reduce(
      (total, order) => {

        return (
          total +
          Number(
            order.totalAmount || 0
          )
        );

      },
      0
    );


  // ORDER STATUS COUNTS

  const deliveredOrders =
    orders.filter(
      (order) =>
        order.orderStatus ===
        "Delivered"
    ).length;


  const preparingOrders =
    orders.filter(
      (order) =>
        order.orderStatus ===
        "Preparing"
    ).length;


  const onTheWayOrders =
    orders.filter(
      (order) =>
        order.orderStatus ===
        "On the way"
    ).length;


  const cancelledOrders =
    orders.filter(
      (order) =>
        order.orderStatus ===
        "Cancelled"
    ).length;


  // TOTAL ACTIVE ORDERS

  const activeOrders =
    preparingOrders +
    onTheWayOrders;


  // DASHBOARD STATS

  const stats = [

    {
      icon: "💰",
      title: "Total Revenue",
      value:
        `₹${totalRevenue.toLocaleString(
          "en-IN"
        )}`,
      change: "Live",
      color: "orange",
    },

    {
      icon: "📦",
      title: "Total Orders",
      value:
        orders.length.toLocaleString(
          "en-IN"
        ),
      change: "Live",
      color: "purple",
    },

    {
      icon: "👥",
      title: "Customers",
      value:
        customers.length.toLocaleString(
          "en-IN"
        ),
      change: "Live",
      color: "pink",
    },

    {
      icon: "🍽️",
      title: "Restaurants",
      value:
        restaurants.length.toLocaleString(
          "en-IN"
        ),
      change: "Live",
      color: "blue",
    },

  ];


  // RECENT 5 ORDERS

  const recentOrders =
    [...orders]
      .sort(
        (a, b) =>
          new Date(
            b.createdAt
          ) -
          new Date(
            a.createdAt
          )
      )
      .slice(0, 5);
      return (

    <div className="admin-page">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <Link
          to="/"
          className="admin-logo"
        >

          <span>
            🍔
          </span>

          <strong>
            Bite
            <b>Rush</b>
          </strong>

        </Link>


        <div className="admin-profile">

          <div className="admin-avatar">
            A
          </div>

          <div>

            <strong>
              Admin
            </strong>

            <span>
              Super Admin
            </span>

          </div>

        </div>


        <nav className="admin-nav">

          <p className="admin-nav-title">
            MAIN MENU
          </p>


          <Link
            to="/admin"
            className="admin-nav-link active"
          >
            <span>
              📊
            </span>

            Dashboard
          </Link>


          <Link
            to="/admin/orders"
            className="admin-nav-link"
          >
            <span>
              📦
            </span>

            Orders
          </Link>


          <Link
            to="/admin/restaurants"
            className="admin-nav-link"
          >
            <span>
              🍽️
            </span>

            Restaurants
          </Link>


          <Link
            to="/admin/food"
            className="admin-nav-link"
          >
            <span>
              🍔
            </span>

            Food Items
          </Link>


          <Link
            to="/admin/users"
            className="admin-nav-link"
          >
            <span>
              👥
            </span>

            Customers
          </Link>


          <Link
            to="/admin/offers"
            className="admin-nav-link"
          >
            <span>
              🎟️
            </span>

            Offers
          </Link>


          <p className="admin-nav-title">
            SETTINGS
          </p>


          <Link
            to="/admin/settings"
            className="admin-nav-link"
          >
            <span>
              ⚙️
            </span>

            Settings
          </Link>

        </nav>


        <div className="admin-sidebar-bottom">

          <Link
            to="/"
            className="admin-home-link"
          >
            🏠 View Website
          </Link>


          <Link
            to="/login"
            className="admin-logout"
          >
            🚪 Logout
          </Link>

        </div>

      </aside>
      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-topbar">

          <div>

            <p className="admin-greeting">
              GOOD MORNING, ADMIN 👋
            </p>

            <h1>
              Dashboard
            </h1>

          </div>


          <div className="admin-top-actions">

            <button
              className="admin-icon-btn"
            >
              🔔

              <span className="notification-dot">
              </span>

            </button>


            <button
              className="admin-date"
              onClick={
                fetchDashboardData
              }
            >
              🔄 Refresh
            </button>

          </div>

        </header>


        {/* LOADING */}

        {loading && (

          <div className="admin-loading">

            <h3>
              Loading dashboard...
            </h3>

            <p>
              Fetching latest data.
            </p>

          </div>

        )}


        {/* STAT CARDS */}

        <section className="admin-stats">

          {stats.map(
            (stat) => (

              <div
                className={`admin-stat-card ${stat.color}`}
                key={stat.title}
              >

                <div className="admin-stat-top">

                  <div className="admin-stat-icon">
                    {stat.icon}
                  </div>

                  <span className="stat-change">
                    {stat.change}
                  </span>

                </div>


                <p>
                  {stat.title}
                </p>


                <h2>
                  {stat.value}
                </h2>

              </div>

            )
          )}

        </section>
        {/* DASHBOARD GRID */}

        <section className="admin-dashboard-grid">


          {/* REVENUE OVERVIEW */}

          <div className="admin-card sales-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Revenue Overview
                </h3>

                <p>
                  Current platform revenue
                </p>

              </div>

              <span className="stat-change">
                Live Data
              </span>

            </div>


            <div className="sales-chart">

              <div className="chart-values">

                <span>
                  ₹30K
                </span>

                <span>
                  ₹20K
                </span>

                <span>
                  ₹10K
                </span>

                <span>
                  ₹0
                </span>

              </div>


              <div className="chart-area">

                <div
                  className="chart-bar"
                  style={{
                    height: "45%"
                  }}
                >
                  <span>
                    Jan
                  </span>
                </div>


                <div
                  className="chart-bar"
                  style={{
                    height: "60%"
                  }}
                >
                  <span>
                    Feb
                  </span>
                </div>


                <div
                  className="chart-bar"
                  style={{
                    height: "52%"
                  }}
                >
                  <span>
                    Mar
                  </span>
                </div>


                <div
                  className="chart-bar"
                  style={{
                    height: "72%"
                  }}
                >
                  <span>
                    Apr
                  </span>
                </div>


                <div
                  className="chart-bar"
                  style={{
                    height: "65%"
                  }}
                >
                  <span>
                    May
                  </span>
                </div>


                <div
                  className="chart-bar"
                  style={{
                    height: "82%"
                  }}
                >
                  <span>
                    Jun
                  </span>
                </div>


                <div
                  className="chart-bar current"
                  style={{
                    height: "95%"
                  }}
                >
                  <span>
                    Jul
                  </span>
                </div>

              </div>

            </div>

          </div>


          {/* ORDER STATUS */}

          <div className="admin-card order-status-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Order Status
                </h3>

                <p>
                  All current orders
                </p>

              </div>

            </div>


            <div className="order-circle">

              <div className="circle-inner">

                <strong>
                  {orders.length}
                </strong>

                <span>
                  Orders
                </span>

              </div>

            </div>


            <div className="order-status-list">


              <div>

                <span className="status-dot delivered">
                </span>

                Delivered

                <strong>
                  {deliveredOrders}
                </strong>

              </div>


              <div>

                <span className="status-dot preparing">
                </span>

                Preparing

                <strong>
                  {preparingOrders}
                </strong>

              </div>


              <div>
                <span className="status-dot onway">
                </span>

                On the way

                <strong>
                  {onTheWayOrders}
                </strong>

              </div>


              <div>

                <span className="status-dot cancelled">
                </span>

                Cancelled

                <strong>
                  {cancelledOrders}
                </strong>

              </div>

            </div>

          </div>

        </section>
        {/* RECENT ORDERS */}

        <section className="admin-card recent-orders">

          <div className="admin-card-header">

            <div>

              <h3>
                Recent Orders
              </h3>

              <p>
                Latest customer orders
              </p>

            </div>


            <Link
              to="/admin/orders"
              className="view-all"
            >
              View All →
            </Link>

          </div>


          <div className="orders-table-wrapper">

            <table className="orders-table">

              <thead>

                <tr>

                  <th>
                    Order ID
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Restaurant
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

                {recentOrders.length > 0 ? (

                  recentOrders.map(
                    (order) => (

                      <tr
                        key={
                          order._id
                        }
                      >

                        <td>

                          <strong>
                            #
                            {
                              order._id
                                ?.slice(-6)
                                .toUpperCase()
                            }
                          </strong>

                        </td>


                        <td>

                          {
                            order.customerName ||
                            "Unknown"
                          }

                        </td>


                        <td>

                          {
                            order.items?.[0]
                              ?.restaurant ||
                            "BiteRush"
                          }

                        </td>


                        <td>

                          <strong>

                            ₹
                            {
                              Number(
                                order.totalAmount ||
                                0
                              ).toLocaleString(
                                "en-IN"
                              )
                            }

                          </strong>

                        </td>


                        <td>

                          <span
                            className={`order-status ${
                              order.orderStatus
                                ?.toLowerCase()
                                .replaceAll(
                                  " ",
                                  "-"
                                )
                            }`}
                          >

                            {
                              order.orderStatus ||
                              "Placed"
                            }

                          </span>

                        </td>


                        <td>

                          <Link
                            to="/admin/orders"
                            className="table-action"
                          >
                            →
                          </Link>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      style={{
                        textAlign:
                          "center",
                        padding:
                          "30px",
                      }}
                    >

                      No orders found

                    </td>
                    </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>
        {/* BOTTOM GRID */}

        <section className="admin-bottom-grid">


          {/* PLATFORM OVERVIEW */}

          <div className="admin-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Platform Overview
                </h3>

                <p>
                  Current platform statistics
                </p>

              </div>

            </div>


            <div className="top-restaurant-list">


              <div className="top-restaurant">

                <div className="restaurant-rank">
                  01
                </div>

                <div className="restaurant-mini-icon">
                  🍽️
                </div>

                <div className="restaurant-info">

                  <strong>
                    Restaurants
                  </strong>

                  <span>
                    Active restaurants
                  </span>

                </div>

                <strong>
                  {
                    restaurants.length
                  }
                </strong>

              </div>


              <div className="top-restaurant">

                <div className="restaurant-rank">
                  02
                </div>

                <div className="restaurant-mini-icon">
                  🍔
                </div>

                <div className="restaurant-info">

                  <strong>
                    Food Items
                  </strong>

                  <span>
                    Available menu items
                  </span>

                </div>

                <strong>
                  {
                    foodItems.length
                  }
                </strong>

              </div>


              <div className="top-restaurant">

                <div className="restaurant-rank">
                  03
                </div>

                <div className="restaurant-mini-icon">
                  👥
                </div>

                <div className="restaurant-info">

                  <strong>
                    Customers
                  </strong>

                  <span>
                    Registered users
                  </span>

                </div>

                <strong>
                  {
                    customers.length
                  }
                </strong>

              </div>


              <div className="top-restaurant">

                <div className="restaurant-rank">
                  04
                </div>

                <div className="restaurant-mini-icon">
                  📦
                </div>

                <div className="restaurant-info">

                  <strong>
                    Active Orders
                  </strong>

                  <span>
                    Preparing + On the way
                  </span>

                </div>

                <strong>
                  {
                    activeOrders
                  }
                </strong>

              </div>

            </div>

          </div>


          {/* QUICK ACTIONS */}

          <div className="admin-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Quick Actions
                </h3>

                <p>
                  Manage your platform
                </p>

              </div>

            </div>


            <div className="quick-actions">


              <Link
                to="/admin/restaurants"
                className="quick-action orange"
              >

                <span>
                  🍽️
                </span>

                <strong>
                  Add Restaurant
                </strong>

                <small>
                  Create new restaurant
                </small>

              </Link>


              <Link
                to="/admin/food"
                className="quick-action purple"
              >

                <span>
                  🍔</span>

                <strong>
                  Add Food
                </strong>

                <small>
                  Add a new menu item
                </small>

              </Link>


              <Link
                to="/admin/offers"
                className="quick-action pink"
              >

                <span>
                  🎟️
                </span>

                <strong>
                  Create Offer
                </strong>

                <small>
                  Launch new promotion
                </small>

              </Link>


              <Link
                to="/admin/orders"
                className="quick-action blue"
              >

                <span>
                  📦
                </span>

                <strong>
                  Manage Orders
                </strong>

                <small>
                  View all orders
                </small>

              </Link>

            </div>

          </div>

        </section>
        </main>

    </div>

  );

}

export default AdminDashboard;