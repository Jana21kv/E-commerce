import { Link } from "react-router-dom";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        🛍️ ShopKart
      </div>

      {/* Search Bar */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
        />

        <button>
          <FaSearch />
        </button>
      </div>

      {/* Navigation */}
      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

      </ul>

      {/* Cart */}
      <Link to="/cart" className="cart-icon">
        <FaShoppingCart />
      </Link>

    </nav>
  );
}

export default Navbar;