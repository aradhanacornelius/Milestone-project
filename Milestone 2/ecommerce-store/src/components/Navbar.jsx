
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopEase<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
