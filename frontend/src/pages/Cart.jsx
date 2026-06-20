import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const checkout = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed!");

      fetchCart();

      navigate("/orders");

    } catch (error) {
      console.log(error);
    }
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <BackButton />
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div
              className="cart-card"
              key={item._id}
            >
              <h3>{item.product.name}</h3>

              <p>₹{item.product.price}</p>

              <p>
                Quantity: {item.quantity}
              </p>

              <button
                onClick={() =>
                  removeItem(item._id)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <div className="total-box">
            <h2>Total: ₹{total}</h2>

            <button
              className="checkout-btn"
              onClick={checkout}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;