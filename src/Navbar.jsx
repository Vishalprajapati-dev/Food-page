import React from "react";
import "./Navbar.css";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <h2>🍴 Food's Restaurant</h2>
      <div className="cart-icon">
        <FaShoppingCart className="cart" />
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </nav>
  );
};

export default Navbar;
