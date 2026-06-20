import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {

   const navigate = useNavigate();

  const addToCart = async () => {
    try {
      const token =
        localStorage.getItem("token");
        

      await API.post(
        "/cart",
        {
          productId: product._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added to cart");
    } catch (error) {
      alert("Login first");
    }
  };

  return (
    <div
  className="product-card"
  onClick={() =>
    navigate(`/product/${product._id}`)
  }
>
      <img
  src={product.image}
  alt={product.name}
  style={{
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "12px",
  }}
/>
      
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <h2>₹{product.price}</h2>

      <button
  onClick={(e) => {
    e.stopPropagation();
    addToCart();
  }}

        style={{
          width: "100%",
          padding: "10px",
          background: "#ff4d94",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginTop: "10px",
        }}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;