import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (

    <div className="product-card">

      <div className="image-box">
        <img src={product.image} alt={product.name}/>
      </div>

      <div className="product-info">

        <h3>{product.name}</h3>

        <div className="rating">
          <FaStar/>
          <FaStar/>
          <FaStar/>
          <FaStar/>
          <FaStar/>
        </div>

        <h2>₹ {product.price}</h2>

        <div className="buttons">

          <button className="wishlist">
            <FaHeart/>
          </button>

          <button
            className="cart"
            onClick={() => addToCart(product)}
          >
            <FaShoppingCart/>
            Add To Cart
          </button>

        </div>

      </div>

    </div>

  );

}

export default ProductCard;