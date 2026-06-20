import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

import API from "../services/api";

function Home() {
  const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
  try {
    const res = await API.get("/products");
    setProducts(res.data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

if (loading) {
  return (
    <>
      <Navbar />
      <h2
        style={{
          textAlign:"center",
          marginTop:"100px",
          color:"#d63384"
        }}
      >
        Loading Products...
      </h2>
    </>
  );
}

const filteredProducts = products
  .filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .filter(
    (product) =>
      category === "All" ||
      product.category === category
  );

  return (
    <>
      <Navbar />

      <h1
  style={{
    color:"#d63384",
    margin:"20px"
  }}
>
  Our Products 💖
</h1>

<input
  className="search-bar"
  type="text"
  placeholder="🔍 Search products..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>

<div
  style={{
    display: "flex",
    gap: "10px",
    margin: "0 20px 20px",
    flexWrap: "wrap",
  }}
>
  <button
  className="category-btn"
  onClick={() => setCategory("All")}
>
  All
</button>

<button
  className="category-btn"
  onClick={() => setCategory("Electronics")}
>
  Electronics
</button>

<button
  className="category-btn"
  onClick={() => setCategory("Fashion")}
>
  Fashion
</button>

<button
  className="category-btn"
  onClick={() => setCategory("Books")}
>
  Books
</button>
</div>



      <div
  style={{
    display: "grid",
    gridTemplateColumns:
  "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
    padding: "20px",
  }}
>
 {filteredProducts.length === 0 ? (
  <h2
    style={{
      color: "#d63384",
      textAlign: "center",
      gridColumn: "1 / -1",
    }}
  >
    No products found 
  </h2>
) : (
  filteredProducts.map((product) => (
    <ProductCard
      key={product._id}
      product={product}
    />
  ))
)}
</div>

      <Footer />
    </>
  );
}

export default Home;