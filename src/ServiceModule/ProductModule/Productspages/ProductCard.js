import React from "react";
import "./Products.css";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <button className="btn-outline-bg-color" onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
