
import { useState } from "react";
import products from "../data/products";
import { useCart } from "../context/useCart";

function ProductGrid() {
  const [favourites, setFavourites] = useState([]);
  const { addToCart } = useCart();

  function toggleFavourite(id) {
    setFavourites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <section className="products-section" id="shop">
      <div className="products-heading">
        <div>
          <p className="section-label">THE NOIRÉ EDIT</p>
          <h2>Our Favourite Finds</h2>
          <span>Pieces you'll want to keep forever.</span>
        </div>

        <a href="#shop" className="view-all">
          View All Products →
        </a>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              {product.tag && (
                <span className="product-tag">
                  {product.tag}
                </span>
              )}

              <button
                className={`favourite-btn ${
                  favourites.includes(product.id) ? "active" : ""
                }`}
                onClick={() => toggleFavourite(product.id)}
                aria-label="Toggle favourite"
              >
                {favourites.includes(product.id) ? "♥" : "♡"}
              </button>
            </div>

            <div className="product-info">
              <p>{product.category}</p>

              <div className="product-details">
                <h3>{product.name}</h3>
                <span>₹{product.price}</span>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductGrid;
