import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";

function AdminDashboard() {

  const { logout } = useContext(AuthContext);
const navigate = useNavigate();

const handleLogout = () => {
  logout();
  navigate("/login");
};
  return (
    <div className="admin-dashboard">
      <BackButton />
      <h1>Welcome Admin 👑</h1>

      <button
  className="admin-logout-btn"
  onClick={handleLogout}
>
  Logout
</button>

      <div className="dashboard-grid">

        <Link
          to="/admin/products"
          className="dashboard-card"
        >
          <h2>📦 Products</h2>
          <p>
            Add, view and delete products
          </p>
        </Link>

        <Link
          to="/admin/orders"
          className="dashboard-card"
        >
          <h2>🛒 Orders</h2>
          <p>
            Manage customer orders
          </p>
        </Link>

      </div>
    </div>
  );
}

export default AdminDashboard;