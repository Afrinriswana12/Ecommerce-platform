import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
  stock: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const createProduct = async (e) => {
  e.preventDefault();

  try {
    const token =
      localStorage.getItem("token");

    await API.post(
      "/products",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchProducts();

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      stock: "",
    });

    alert("Product Added");
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const token =
        localStorage.getItem("token");

      await API.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div className="admin-products-container">
    <form
      className="product-form"
      onSubmit={createProduct}
    >
      <BackButton />
      <h2>Add Product 💖</h2>

      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
      />

      <button type="submit">
        Add Product
      </button>
    </form>

    <h1>Manage Products 💖</h1>

    <div className="admin-products-grid">
      {products.map((product) => (
        <div
          className="admin-product-card"
          key={product._id}
        >
          <h3>{product.name}</h3>

          <p>{product.description}</p>

          <h2>₹{product.price}</h2>

          <p>Stock: {product.stock}</p>

          <button
            className="delete-btn"
            onClick={() =>
              deleteProduct(product._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </div>
);
}

export default AdminProducts;