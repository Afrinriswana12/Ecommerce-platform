import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } =
    useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
  logout();
  navigate("/login");
};

  return (
    <nav
      style={{
        background: "linear-gradient(90deg,#d63384,#ff4d94)",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>E-Commerce Store</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/orders">Orders</Link>

        {user?.role === "admin" && (
  <Link to="/admin">
    Dashboard
  </Link>
)}

        {!user ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <span>
              Welcome, {user.name}
            </span>

            <button
              onClick={handleLogout}
              style={{
                padding: "8px 12px",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;