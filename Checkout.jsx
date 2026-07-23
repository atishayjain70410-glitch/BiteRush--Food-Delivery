import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Cart se data receive karna
  const cartData = location.state || {};

  const cartItems =
    cartData.cartItems || [];

  const subtotal =
    cartData.subtotal || 0;

  const deliveryFee =
    cartData.deliveryFee || 0;

  const discount =
    cartData.discount || 0;

  const total =
    cartData.total || 0;

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [formData, setFormData] =
    useState({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.pincode
    ) {
      alert(
        "Please fill all delivery details."
      );

      return;
    }

    if (cartItems.length === 0) {
      alert(
        "Your cart is empty."
      );

      return;
    }

    const orderData = {
      customerName:
        formData.name,

      customerEmail:
        "customer@example.com",

      phone:
        formData.phone,

      deliveryAddress:
        `${formData.address}, ${formData.city} - ${formData.pincode}`,

      items: cartItems.map(
        (item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })
      ),

      subtotal:
        subtotal,

      deliveryFee:
        deliveryFee,

      discount:
        discount,

      totalAmount:
        total,

      paymentMethod:
        paymentMethod,

      paymentStatus:
        "Pending",

      orderStatus:
        "Placed",
    };

    try {
      const response =
        await fetch(
          "http://localhost:5000/api/orders",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              orderData
            ),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to place order"
        );
      }

      alert(
        "Order placed successfully!"
      );

      navigate(
        "/order-confirmation",
        {
          state: {
            order:
              data.order,
          },
        }
      );

    } catch (error) {
      console.error(
        "Order Error:",
        error
      );

      alert(
        "Failed to place order. Please try again."
      );
    }
  };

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
      {/* CHECKOUT MAIN CONTENT */}

      <main className="checkout-content">

        <div className="container">

          <div className="checkout-heading">

            <p className="section-label">
              FINAL STEP
            </p>

            <h1>
              Complete your
              <span> order.</span>
            </h1>

            <p>
              Enter your delivery details and
              choose your payment method.
            </p>

          </div>


          <div className="checkout-layout">

            {/* LEFT SIDE - FORM */}

            <form
              className="checkout-form"
              onSubmit={placeOrder}
            >

              {/* DELIVERY DETAILS */}

              <div className="checkout-card">

                <h2>
                  📍 Delivery Details
                </h2>

                <div className="form-grid">

                  <div className="form-group">

                    <label>
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>


                <div className="form-group">

                  <label>
                    Complete Address
                  </label>

                  <textarea
                    name="address"
                    placeholder="House no., street, area..."
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    required
                  />

                </div>


                <div className="form-grid">

                  <div className="form-group">

                    <label>
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="Enter city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      placeholder="Enter pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>

              </div>


              {/* PAYMENT METHOD */}

              <div className="checkout-card">

                <h2>
                  💳 Payment Method
                </h2>

                <div className="payment-options">

                  {/* COD */}

                  <label
                    className={
                      paymentMethod === "COD"
                        ? "payment-option selected"
                        : "payment-option"
                    }
                  >

                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />

                    <div>

                      <strong>
                        Cash on Delivery
                      </strong>

                      <p>
                        Pay when your order arrives.
                      </p>

                    </div>

                  </label>


                  {/* UPI */}

                  <label
                    className={
                      paymentMethod === "UPI"
                        ? "payment-option selected"
                        : "payment-option"
                    }
                  >

                    <input
                      type="radio"
                      name="payment"
                      value="UPI"
                      checked={
                        paymentMethod === "UPI"
                      }
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value
                        )
                      }
                    />

                    <div>

                      <strong>
                        UPI Payment
                      </strong>

                      <p>
                        Pay securely using UPI.
                      </p>

                    </div>

                  </label>


                  {/* CARD */}

                  <label
                    className={
                      paymentMethod === "CARD"
                        ? "payment-option selected"
                        : "payment-option"
                    }
                  >

                    <input
                      type="radio"
                      name="payment"
                      value="CARD"
                      checked={
                        paymentMethod === "CARD"
                      }
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value
                        )
                      }
                    />

                    <div>

                      <strong>
                        Credit / Debit Card
                      </strong>

                      <p>
                        Pay using your bank card.
                      </p>

                    </div>

                  </label>

                </div>

              </div>


              {/* PLACE ORDER BUTTON */}

              <button
                type="submit"
                className="checkout-btn place-order-btn"
              >

                Place Order

                <span>
                  →
                </span>

              </button>

            </form>
            {/* RIGHT SIDE - ORDER SUMMARY */}

            <aside className="checkout-summary">

              <h2>
                Order Summary
              </h2>


              {/* ACTUAL CART ITEMS */}

              {cartItems.map(
                (item) => (

                  <div
                    className="checkout-summary-item"
                    key={item.id}
                  >

                    <div>
                      {item.emoji}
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


              <div className="summary-divider" />


              {/* SUBTOTAL */}

              <div className="summary-line">

                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{subtotal}
                </strong>

              </div>


              {/* DELIVERY FEE */}

              <div className="summary-line">

                <span>
                  Delivery Fee
                </span>

                <strong>
                  ₹{deliveryFee}
                </strong>

              </div>


              {/* DISCOUNT */}

              <div className="summary-line discount-line">

                <span>
                  Discount
                </span>

                <strong>
                  -₹{discount}
                </strong>

              </div>


              <div className="summary-divider" />


              {/* TOTAL */}

              <div className="summary-total">

                <span>
                  Total
                </span>

                <strong>
                  ₹{total}
                </strong>

              </div>


              {/* DELIVERY INFO */}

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

            </aside>

          </div>

        </div>

      </main>{/* FOOTER */}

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

export default Checkout;