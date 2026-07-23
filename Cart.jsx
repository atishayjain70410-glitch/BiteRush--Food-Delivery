import { useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Classic Cheeseburger",
      restaurant: "Burger House",
      price: 249,
      quantity: 1,
      emoji: "🍔",
    },
    {
      id: 2,
      name: "Farmhouse Pizza",
      restaurant: "Pizza Paradise",
      price: 399,
      quantity: 1,
      emoji: "🍕",
    },
  ]);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const applyCoupon = () => {
    if (
      coupon.trim().toUpperCase() ===
      "WELCOME50"
    ) {
      setDiscount(50);
      alert("Coupon applied successfully!");
    } else {
      setDiscount(0);
      alert("Invalid coupon code");
    }
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  const deliveryFee =
    cartItems.length > 0
      ? 40
      : 0;

  const total =
    subtotal +
    deliveryFee -
    discount;

  return (
    <div className="cart-page">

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
              className="cart-btn active-cart"
            >
              🛒

              <span className="cart-count">
                {cartItems.length}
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


      {/* MAIN CONTENT */}

      <main className="cart-content">

        <div className="container">

          <div className="cart-heading">

            <div>

              <p className="section-label">
                YOUR ORDER
              </p>

              <h1>
                Your
                <span> cart.</span>
              </h1>

            </div>

            <Link
              to="/explore"
              className="continue-shopping"
            >
              ← Continue Shopping
            </Link>

          </div>


          <div className="cart-layout">

            {/* CART ITEMS */}

            <div className="cart-items-section">

              <div className="cart-restaurant-header">

                <div className="cart-restaurant-icon">
                  🍽️
                </div>

                <div>

                  <h3>
                    Your selected items
                  </h3>

                  <p>
                    Delivering to your saved address
                  </p>

                </div>

              </div>


              <div className="cart-items">

                {cartItems.length > 0 ? (
                  cartItems.map(
                    (item) => (

                      <div
                        className="cart-item"
                        key={item.id}
                      >

                        <div className="cart-item-image">
                          {item.emoji}
                        </div>

                        <div className="cart-item-info">

                          <h3>
                            {item.name}
                          </h3>

                          <p>
                            {item.restaurant}
                          </p>

                          <span className="cart-item-price">
                            ₹{item.price}
                          </span>

                        </div>

                        <div className="quantity-control">

                          <button
                            onClick={() =>
                              decreaseQuantity(
                                item.id
                              )
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increaseQuantity(
                                item.id
                              )
                            }
                          >
                            +
                          </button>

                        </div>

                      </div>

                    )
                  )

                ) : (

                  <div className="empty-cart">

                    <span>
                      🛒
                    </span>

                    <h3>
                      Your cart is empty
                    </h3>

                    <p>
                      Add some delicious food
                      to get started.
                    </p>

                    <Link
                      to="/restaurants"
                      className="checkout-btn"
                    >
                      Browse Restaurants →
                    </Link>

                  </div>

                )}

              </div>
              {/* COUPON */}

              {cartItems.length > 0 && (

                <div className="cart-coupon">

                  <div className="coupon-icon">
                    🎟️
                  </div>

                  <div className="coupon-text">

                    <h4>
                      Have a coupon?
                    </h4>

                    <p>
                      Apply a promo code and
                      save more on your order.
                    </p>

                  </div>

                  <div className="coupon-input">

                    <input
                      type="text"
                      placeholder="Enter coupon"
                      value={coupon}
                      onChange={(e) =>
                        setCoupon(
                          e.target.value
                        )
                      }
                    />

                    <button
                      onClick={
                        applyCoupon
                      }
                    >
                      Apply
                    </button>

                  </div>

                </div>

              )}

            </div>


            {/* ORDER SUMMARY */}

            {cartItems.length > 0 && (

              <aside className="order-summary">

                <h2>
                  Order Summary
                </h2>

                <div className="summary-line">

                  <span>
                    Subtotal
                  </span>

                  <strong>
                    ₹{subtotal}
                  </strong>

                </div>

                <div className="summary-line">

                  <span>
                    Delivery Fee
                  </span>

                  <strong>
                    ₹{deliveryFee}
                  </strong>

                </div>

                <div className="summary-line discount-line">

                  <span>
                    Discount
                  </span>

                  <strong>
                    -₹{discount}
                  </strong>

                </div>

                <div className="summary-divider" />

                <div className="summary-total">

                  <span>
                    Total
                  </span>

                  <strong>
                    ₹{total}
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


                {/* MODIFIED CHECKOUT LINK */}

                <Link
                  to="/checkout"
                  state={{
                    cartItems:
                      cartItems,
                    subtotal:
                      subtotal,
                    deliveryFee:
                      deliveryFee,
                    discount:
                      discount,
                    total:
                      total,
                  }}
                  className="checkout-btn"
                >

                  Proceed to Checkout

                  <span>
                    →
                  </span>

                </Link>


                <div className="secure-payment">
                  🔒 Secure & safe payments
                </div>

              </aside>

            )}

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

export default Cart;