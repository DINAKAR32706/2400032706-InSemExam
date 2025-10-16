import React from "react";

export default function ProductPopup({ product, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "#fff",
        padding: "20px",
        border: "1px solid #000",
        zIndex: 1000
      }}
    >
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
