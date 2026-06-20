import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get(
        `/products/${id}`
      );

      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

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

    alert(
      `${product.name} added to cart 💖`
    );
  } catch (error) {
    alert("Login first");
  }
};

  if (!product) {
    return <h2>Loading... 💖</h2>;
  }

 return (
  <div
    style={{
      maxWidth: "1200px",
      margin: "40px auto",
      padding: "20px",
    }}
  >
    <div
      style={{
        display: "flex",
        gap: "40px",
        background: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow:
          "0 4px 20px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ flex: 1 }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            maxWidth: "500px",
            borderRadius: "20px",
          }}
        />
      </div>

      <button
  onClick={() => navigate(-1)}
  style={{
    marginBottom: "20px",
    padding: "10px 15px",
    background: "#ff4d94",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  ← Back
</button>

      <div style={{ flex: 1 }}>
        <h1
          style={{
            color: "#d63384",
          }}
        >
          {product.name}
        </h1>

        <p
          style={{
            color: "#666",
            marginTop: "15px",
          }}
        >
          {product.description}
        </p>

        <h2
          style={{
            color: "#ff4d94",
            marginTop: "20px",
          }}
        >
          ₹{product.price}
        </h2>

        <p
          style={{
            marginTop: "15px",
            fontWeight: "bold",
          }}
        >
          Category: {product.category}
        </p>

        <p
          style={{
            marginTop: "10px",
          }}
        >
          Stock Available:
          {" "}
          {product.stock}
        </p>

        <button
  onClick={addToCart}
  style={{
    marginTop: "25px",
    padding: "12px 25px",
    background: "#ff4d94",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
  }}
>
  Add To Cart 
</button>
      </div>
    </div>
  </div>
);
}

export default ProductDetails;