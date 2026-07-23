import { Link } from "react-router-dom";

function AdminSettings() {
  return (
    <div className="admin-page">

      <aside className="admin-sidebar">

        <Link to="/" className="admin-logo">
          <span>🍔</span>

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
            className="admin-nav-link"
          >
            <span>📊</span>
            Dashboard
          </Link>

          <Link
            to="/admin/orders"
            className="admin-nav-link"
          >
            <span>📦</span>
            Orders
          </Link>

          <Link
            to="/admin/restaurants"
            className="admin-nav-link"
          >
            <span>🍽️</span>
            Restaurants
          </Link>

          <Link
            to="/admin/food"
            className="admin-nav-link"
          >
            <span>🍔</span>
            Food Items
          </Link>

          <Link
            to="/admin/users"
            className="admin-nav-link"
          >
            <span>👥</span>
            Customers
          </Link>

          <Link
            to="/admin/offers"
            className="admin-nav-link"
          >
            <span>🎟️</span>
            Offers
          </Link>


          <p className="admin-nav-title">
            SETTINGS
          </p>

          <Link
            to="/admin/settings"
            className="admin-nav-link active"
          >
            <span>⚙️</span>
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


      <main className="admin-main">

        <header className="admin-topbar">

          <div>

            <p className="admin-greeting">
              ACCOUNT SETTINGS
            </p>

            <h1>
              Settings
            </h1>

          </div>

        </header>


        <section className="admin-settings-grid">
            <div className="admin-settings-card">

            <div className="admin-card-header">

              <div>
                <h3>
                  Admin Profile
                </h3>

                <p>
                  Manage your account information
                </p>
              </div>

            </div>


            <div className="settings-profile">

              <div className="settings-avatar">
                A
              </div>

              <div>
                <strong>
                  Admin
                </strong>

                <p>
                  Super Administrator
                </p>
              </div>

            </div>


            <div className="settings-form-grid">

              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  defaultValue="Admin"
                />

              </div>


              <div className="form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  defaultValue="admin@biterush.com"
                />

              </div>

            </div>


            <button className="settings-save-btn">
              Save Profile
            </button>

          </div>


          <div className="admin-settings-card">

            <div className="admin-card-header">

              <div>
                <h3>
                  Notifications
                </h3>

                <p>
                  Choose which notifications you receive
                </p>
              </div>

            </div>


            <div className="settings-option">

              <div>

                <strong>
                  New Order Notifications
                </strong>

                <p>
                  Get notified when a new order is placed.
                </p>

              </div>

              <label className="toggle-switch">

                <input
                  type="checkbox"
                  defaultChecked
                />

                <span className="toggle-slider"></span>

              </label>

            </div>


            <div className="settings-option">

              <div>

                <strong>
                  Customer Notifications
                </strong>

                <p>
                  Receive updates about customer activity.
                </p>

              </div>

              <label className="toggle-switch">

                <input
                  type="checkbox"
                  defaultChecked
                />

                <span className="toggle-slider"></span>

              </label>

            </div>


            <div className="settings-option">

              <div>

                <strong>
                  Promotional Updates
                </strong>

                <p>
                  Receive updates about promotions and offers.
                </p>

              </div>

              <label className="toggle-switch">

                <input
                  type="checkbox"
                />

                <span className="toggle-slider"></span>

              </label>

            </div>

          </div>
          <div className="admin-settings-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Security
                </h3>

                <p>
                  Keep your admin account secure
                </p>

              </div>

            </div>


            <div className="settings-form-grid">

              <div className="form-group">

                <label>
                  Current Password
                </label>

                <input
                  type="password"
                  placeholder="Enter current password"
                />

              </div>


              <div className="form-group">

                <label>
                  New Password
                </label>

                <input
                  type="password"
                  placeholder="Enter new password"
                />

              </div>

            </div>


            <button className="settings-save-btn">
              Update Password
            </button>

          </div>


          <div className="admin-settings-card">

            <div className="admin-card-header">

              <div>

                <h3>
                  Platform Preferences
                </h3>

                <p>
                  Manage your BiteRush platform settings
                </p>

              </div>

            </div>


            <div className="settings-option">

              <div>

                <strong>
                  Dark Mode
                </strong>

                <p>
                  Use dark theme for the admin dashboard.
                </p>

              </div>

              <label className="toggle-switch">

                <input
                  type="checkbox"
                />

                <span className="toggle-slider"></span>

              </label>

            </div>


            <div className="settings-option">

              <div>

                <strong>
                  Maintenance Mode
                </strong>

                <p>
                  Temporarily disable customer ordering.
                </p>

              </div>

              <label className="toggle-switch">

                <input
                  type="checkbox"
                />

                <span className="toggle-slider"></span>

              </label>

            </div>

          </div>
          </section>

      </main>

    </div>
  );
}

export default AdminSettings;