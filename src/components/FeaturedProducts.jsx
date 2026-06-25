import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../data/products";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="featured">
      <h2>Featured Products</h2>

      <p>Explore our best-selling products.</p>

      <div className="product-grid">
        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      <div className="view-all">
        <Link to="/products">
          <button className="view-btn">
            View All Products
          </button>
        </Link>
      </div>
    </section>
  );
}

export default FeaturedProducts;