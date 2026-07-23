import { Link, useLocation } from "react-router-dom";

function OrderConfirmation() {
  const location = useLocation();

  const order = location.state?.order;

  // Agar direct URL open kiya aur order data nahi hai
  if (!order) {
    return (
      <div className="checkout-page">

        <nav className="navbar">
          <div className="container nav-content">

            <Link to="/" className="logo">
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

          </div>
        </nav>


        <main className="checkout-content">

          <div className="container">

            <div className="checkout-card">

              <h2>
                Order information not found
              </h2>

              <p>
                Please place an order first to
                view the order confirmation.
              </p>

              <Link
                to="/"
                className="checkout-btn"
              >
                Go to Home →
              </Link>

            </div>

          </div>

        </main>

      </div>
    );
  }


  return (
    <div className="checkout-page">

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

            <Link to="/restaurants">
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
            </Link>

          </div>

        </div>

      </nav>


      {/* MAIN */}

      <main className="checkout-content">

        <div className="container">

          {/* SUCCESS MESSAGE */}

          <div className="checkout-heading">

            <div
              style={{
                fontSize: "60px",
                marginBottom: "15px",
              }}
            >
              ✅
            </div>

            <p className="section-label">
              ORDER CONFIRMED
            </p>

            <h1>
              Thank you for
              <span> your order!</span>
            </h1>

            <p>
              Your order has been placed
              successfully and is being
              prepared.
            </p>

          </div>


          <div className="checkout-layout">
            <div>

              <div className="checkout-card">

                <div
                  className="admin-card-header"
                >

                  <div>

                    <h2>
                      Order Details
                    </h2>

                    <p>
                      Order ID: #
                      {order._id?.slice(-8)}
                    </p>

                  </div>

                  <span
                    className="order-status placed"
                  >
                    {order.orderStatus}
                  </span>

                </div>


                <div
                  className="summary-divider"
                />


                {/* CUSTOMER */}

                <h3>
                  📍 Delivery Details
                </h3>

                <div
                  style={{
                    marginTop: "15px",
                    marginBottom: "25px",
                  }}
                >

                  <p>
                    <strong>
                      Name:
                    </strong>{" "}
                    {order.customerName}
                  </p>

                  <p>
                    <strong>
                      Phone:
                    </strong>{" "}
                    {order.phone}
                  </p>

                  <p>
                    <strong>
                      Address:
                    </strong>{" "}
                    {order.deliveryAddress}
                  </p>

                </div>


                <div
                  className="summary-divider"
                />


                {/* ITEMS */}

                <h3>
                  🍔 Ordered Items
                </h3>


                <div
                  style={{
                    marginTop: "20px",
                  }}
                >

                  {order.items?.map(
                    (item, index) => (

                      <div
                        key={index}
                        className="checkout-summary-item"
                      >

                        <div>
                          🍽️
                        </div>


                        <div>

                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            {item.quantity} × ₹
                            {item.price}
                          </span>

                        </div>


                        <strong>
                          ₹
                          {item.price *
                            item.quantity}
                        </strong>

                      </div>

                    )
                  )}

                </div>

              </div>


              {/* PAYMENT */}

              <div className="checkout-card">

                <h2>
                  💳 Payment Information
                </h2>


                <div
                  className="summary-line"
                  style={{
                    marginTop: "20px",
                  }}
                >

                  <span>
                    Payment Method
                  </span>

                  <strong>
                    {order.paymentMethod}
                  </strong>

                </div>


                <div className="summary-line">

                  <span>
                    Payment Status
                  </span>

                  <strong>
                    {order.paymentStatus}
                  </strong>

                </div>

              </div>

            </div>
            <aside className="checkout-summary">

              <h2>
                Order Summary
              </h2>


              <div className="summary-line">

                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{order.subtotal}
                </strong>

              </div>


              <div className="summary-line">

                <span>
                  Delivery Fee
                </span>

                <strong>
                  ₹{order.deliveryFee}
                </strong>

              </div>


              <div className="summary-line discount-line">

                <span>
                  Discount
                </span>

                <strong>
                  -₹{order.discount}
                </strong>

              </div>


              <div className="summary-divider" />


              <div className="summary-total">

                <span>
                  Total
                </span>

                <strong>
                  ₹{order.totalAmount}
                </strong>

              </div>


              <div className="delivery-info">

                <span>
                  🛵
                </span>

                <div>

                  <strong>
                    Estimated Delivery
                  </strong>

                  <p>
                    25 - 35 minutes
                  </p>

                </div>

              </div>


              <Link
                to="/"
                className="checkout-btn"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "25px",
                }}
              >
                Continue Shopping →
              </Link>

            </aside>

          </div>

        </div>

      </main>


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

export default OrderConfirmation;