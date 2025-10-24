// import React, { useState } from "react";
// import ProductList from "./Productspages/ProductList";
// import Cart from "./Productspages/Cart";
// import productsData from "../../data/productsdata";
// import "./Productspages/Products.css";

// function Products() {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     const existing = cart.find((item) => item.id === product.id);
//     if (existing) {
//       setCart(
//         cart.map((item) =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         )
//       );
//     } else {
//       setCart([...cart, { ...product, qty: 1 }]);
//     }
//   };

//   const removeFromCart = (id) => {
//     setCart(cart.filter((item) => item.id !== id));
//   };

//   return (
//    <div className="min-h-screen bg-gradient-to-b from-red-50 to-yellow-50 text-gray-800">
//       <main className="px-4 md:px-10 lg:px-20 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
//         <div className="md:col-span-3">
//           <ProductList addToCart={addToCart} />
//         </div>
//         <div>
//           <Cart cart={cart} removeFromCart={removeFromCart} />
//         </div>
//       </main>
//       <footer className="bg-red-700 text-white text-center py-4 mt-8">
//         © {new Date().getFullYear()} SpiceMart — Authentic Indian Spices 🌶️
//       </footer>
//     </div>
//   );
// }

// export default Products;


import React, { useState } from "react";
// import { products } from "../data";
// import ProductCard from "../components/ProductCard";
// import "./Products.css";


import ProductList from "./Productspages/ProductList";
import ProductCard from "./Productspages/ProductCard";
import Cart from "./Productspages/Cart";
import productsData from "../../data/productsdata";
import "./Productspages/Products.css";

function Products () {
  const [cart, setCart] = useState([]);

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

  const handleAdd = (item) => {
    setCart([...cart, item]);
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="products-page">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={handleAdd} />
        ))}
      </div>
    </div>
  );
};

export default Products;
