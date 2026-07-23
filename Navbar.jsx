import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">

        <Link to="/" className="logo">
          <span className="logo-icon">🍔</span>
          <span>
            Bite<span className="logo-highlight">Rush</span>
          </span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className="active">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/offers">Offers</Link>
        </nav>

        <div className="nav-actions">

          <button className="location-btn">
            📍 Gurugram
          </button>

          <Link to="/cart" className="cart-btn">
            🛒
            <span className="cart-count">0</span>
          </Link>

          <Link to="/login" className="login-btn">
            Login
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;