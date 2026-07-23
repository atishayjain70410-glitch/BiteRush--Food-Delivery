import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-content">

        <div className="footer-brand">

          <Link to="/" className="logo">
            <span className="logo-icon">
              🍔
            </span>

            Bite<span className="logo-highlight">
              Rush
            </span>
          </Link>

          <p>
            Good food. Good mood. Delivered fast.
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
          © 2026 BiteRush. Made with ❤️ for food lovers.
        </p>

      </div>

    </footer>
  );
}

export default Footer;