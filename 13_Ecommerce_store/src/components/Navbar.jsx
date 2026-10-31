import { useState } from "react";
import { useCart } from "../context/useCart";
import CartDrawer from "./CarTDrawer";

function Navbar() {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">NOIRÉ</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-icons">
          <button aria-label="Search">⌕</button>
          <button aria-label="Favourites">♡</button>

          <button
            className="bag-button"
            onClick={() => setIsCartOpen(true)}
          >
            Bag <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </nav>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default Navbar;
