import { useEffect, useState } from "react";
import API from "../services/api";
import BackButton from "../components/BackButton";

function Orders() {
  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await API.get(
        "/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    
      <div className="orders-container">
        <BackButton />
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <h3>
            Order ID:
            {order._id}
          </h3>

          <p>
            Total:
            ₹{order.totalAmount}
          </p>

          <p className="status">
  Status: {order.status}
</p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Orders;