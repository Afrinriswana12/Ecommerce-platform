import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/orders/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-orders-container">
      <BackButton />
      <h1>Manage Orders 💖</h1>

      {orders.map((order) => (
        <div
          className="admin-order-card"
          key={order._id}
        >
          <h3>
            Customer:{" "}
            {order.user?.name || "Unknown"}
          </h3>

          <p>
            Order #
            {order._id.slice(-6)}
          </p>

          <p>
            Total: ₹{order.totalAmount}
          </p>

          <p
            className={`status ${
              order.status ===
              "Delivered"
                ? "delivered"
                : "pending"
            }`}
          >
            Status: {order.status}
          </p>

          <div className="admin-btns">
            <button
              className="ship-btn"
              onClick={() =>
                updateStatus(
                  order._id,
                  "Shipped"
                )
              }
            >
              Ship
            </button>

            <button
              className="deliver-btn"
              onClick={() =>
                updateStatus(
                  order._id,
                  "Delivered"
                )
              }
            >
              Deliver
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;