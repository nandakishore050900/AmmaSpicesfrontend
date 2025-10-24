import React from "react";
import ProductCard from "./ProductCard";
import "./Products.css";
const products = [
  {
    id: 1,
    name: "Red Chilli Powder (Mirchi)",
    price: 120,
    image: "/images/red-chilli.jpg",
    desc: "Pure and spicy red chilli powder made from the finest chillies.",
  },
  {
    id: 2,
    name: "Turmeric Powder (Pasupu)",
    price: 90,
    image: "/images/turmeric.jpg",
    desc: "Bright yellow turmeric powder — fresh and aromatic.",
  },
  {
    id: 3,
    name: "Coriander Powder (Dhaniya)",
    price: 85,
    image: "/images/coriander.jpg",
    desc: "Ground coriander with rich aroma and freshness.",
  },
  {
    id: 4,
    name: "Cumin Seeds (Jeera)",
    price: 110,
    image: "/images/jeera.jpg",
    desc: "High-quality cumin seeds, perfect for all dishes.",
  },
];

export default function ProductList({ addToCart }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-red-700">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
