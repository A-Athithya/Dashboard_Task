import React, { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import Navbar from "../Components/Navbar";
import ProductCard from "../Components/ProductCard";
import RenderTracker from "../Components/RenderTracker";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [sortType, setSortType] = useState("none");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (filterType !== "all") {
      result = result.filter(p => p.category === filterType);
    }
    if (sortType === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === "high") {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, sortType, filterType]);

  const handleAddToCart = useCallback((product) => {
    addToCart(product);
  }, [addToCart]);

  return (
    <>
      <Navbar />
      <div className="products">
        <h1>Products</h1>

        <div className="filters">
          <select onChange={(e) => setSortType(e.target.value)}>
            <option value="none">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

          <select onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={handleAddToCart} />
          ))}
        </div>

        <RenderTracker />
      </div>
    </>
  );
}

export default Products;
