import React from "react";

export default function ProductCard({ product, onSelect }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        cursor: "pointer"
      }}
      onClick={() => onSelect(product)}
    >
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
    </div>
  );
}
