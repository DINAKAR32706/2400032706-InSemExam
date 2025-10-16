import React, { useState } from "react";
import ProductList from "./components/ProductList";
import ProductPopup from "./components/ProductPopup";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div>
      <h1>My Product Store</h1>
      <ProductList onSelect={setSelectedProduct} />
      {selectedProduct && (
        <ProductPopup product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
