import React, { useState } from "react";
import "./Book.css";

function Book({ title, price, image, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div id="book">
      {/* Book image */}
      <img src={image} alt={title} className="book-img" />

      {/* Title & Price */}
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>

      {/* Quantity controls */}
      <div className="qty-controls">
        <button className="qty-btn" onClick={handleDecrease}>−</button>
        <span className="qty">{quantity}</span>
        <button className="qty-btn" onClick={handleIncrease}>+</button>
      </div>

      {/* Add to Cart */}
      <button
        className="cart-btn"
        onClick={() => onAddToCart(title, price, quantity)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Book;
