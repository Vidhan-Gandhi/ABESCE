import React from "react";

function Cart({ cart }) {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <ul style={{ listStyle: "none" }}>
          {cart.map((item, index) => (
            <li key={index}>
              {item.title} — ₹{item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
