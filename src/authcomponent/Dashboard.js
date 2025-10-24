// import React, { useState } from "react";
// import productsData from "../data/productsdata";

// export default function Dashboard() {
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredProducts = productsData.filter((p) =>
//     p.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="dashboard">
//       <h2 className="dashboard-title">Our Products</h2>

//       <input
//         className="dashboard-search"
//         type="text"
//         placeholder="Search products..."
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       <div className="product-grid">
//         {filteredProducts.map((p) => (
//           <div key={p.id} className="product-card">
//             <img src={p.image} alt={p.name} />
//             <h3>{p.name}</h3>
//             <p>{p.description}</p>
//             <span className="price">₹{p.price}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
