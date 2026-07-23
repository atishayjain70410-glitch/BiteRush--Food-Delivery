import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Restaurants from "./pages/Restaurants";
import Offers from "./pages/Offers";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageRestaurants from "./pages/admin/ManageRestaurants";
import ManageFood from "./pages/admin/ManageFood";
import ManageOffers from "./pages/admin/ManageOffers";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import ManageCustomers from "./pages/admin/ManageCustomers";
import AdminSettings from "./pages/admin/AdminSettings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/explore"
          element={<Explore />}
        />

        <Route
          path="/restaurants"
          element={<Restaurants />}
        />

        <Route
          path="/offers"
          element={<Offers />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/orders"
          element={<ManageOrders />}
        />

        <Route
          path="/admin/restaurants"
          element={<ManageRestaurants />}
        />

        <Route
          path="/admin/food"
          element={<ManageFood />}
        />

        <Route
          path="/admin/offers"
          element={<ManageOffers />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/order-confirmation"
          element={<OrderConfirmation />}
      />

        <Route
          path="/admin/users"
          element={<ManageCustomers />}
        />

        <Route
          path="/admin/settings"
          element={<AdminSettings />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;