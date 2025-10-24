// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";
// import AmmaSpices from "../spices_by_amma_logo_page-0001-removebg-preview.png";

// export default function Navbar({ cartCount }) {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const handleSearch = (e) => {
//     setSearch(e.target.value);
//   };

//   return (
//     <header className="navbar">
//       {/* LOGO */}
//       <div className="navbar-logo" onClick={() => navigate("/")}>
//         <img src={AmmaSpices} alt="Amma Spices" className="companyLogo" />
//       </div>

//       {/* HAMBURGER MENU ICON (MOBILE) */}
//       <div
//         className={`menu-toggle ${menuOpen ? "active" : ""}`}
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>

//        {/* SEARCH FIELD */}
//       <div className="navbar-search">
//         <input
//           type="text"
//           value={search}
//           onChange={handleSearch}
//           placeholder="Search products, services..."
//         />
//       </div>

      
//       {/* NAV LINKS */}
//       <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
//         <Link to="/" onClick={() => setMenuOpen(false)}>
//           Home
//         </Link>
//         <Link to="/products" onClick={() => setMenuOpen(false)}>
//           Products
//         </Link>
//         <Link to="/services" onClick={() => setMenuOpen(false)}>
//           Services
//         </Link>
//         <Link to="/about" onClick={() => setMenuOpen(false)}>
//           About
//         </Link>
//         <Link to="/contact" onClick={() => setMenuOpen(false)}>
//           Contact
//         </Link>

//         {/* AUTH LINKS (VISIBLE IN MOBILE MENU TOO)
//         <div className="navbar-auth mobile-auth">
//           <Link to="/login" className="btn-outline" >
//             Login
//           </Link>
//           <Link to="/register" className="btn-primary" onClick={() => setMenuOpen(false)}>
//             Register
//           </Link>
//         </div> */}

//         {/* AUTH BUTTONS (DESKTOP ONLY) */}
//       <div className="navbar-auth desktop-auth">
//         <Link to="/login" className="btn-outline-login" onClick={() => setMenuOpen(false)}>
//           Login
//         </Link>
//         <Link to="/register" className="btn-outline-register"  onClick={() => setMenuOpen(false)}>
//           Register
//         </Link>
//       </div>
//       <div className="relative">
//           <span className="cart-icon">🛒</span>
//           {cartCount > 0 && (
//             <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
//               {cartCount}
//             </span>
//           )}
//         </div>

//       </nav>

     

      
//     </header>
//   );
// }


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import AmmaSpices from "../spices_by_amma_logo_page-0001-removebg-preview.png";

export default function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
    <header className="navbar">
      {/* ---------- ROW 1: LOGO + MENU ---------- */}
      <div className="navbar-top">
        <div className="navbar-logo" onClick={() => navigate("/")}>
          <img src={AmmaSpices} alt="Amma Spices" className="companyLogo" />
        </div>

        <div
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* ---------- ROW 2: SEARCH + CART ---------- */}
      <div className="navbar-bottom">
        <div className="navbar-search">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search products, services..."
          />
        </div>

        <div className="cart-wrapper">
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>
      </div>

      {/* ---------- NAV LINKS ---------- */}
      <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/products" onClick={() => setMenuOpen(false)}>
          Products
        </Link>
        <Link to="/services" onClick={() => setMenuOpen(false)}>
          Services
        </Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        <div className="navbar-auth desktop-auth">
          <Link
            to="/login"
            className="btn-outline-bg-white"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/register"
            className="btn-outline-bg-color"
            onClick={() => setMenuOpen(false)}
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}
