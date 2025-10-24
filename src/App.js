import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./authcomponent/Navbar";
import Dashboard from "./authcomponent/Dashboard";
import Login from "./authcomponent/Login";
import Register from "./authcomponent/Register";
import Home from "../src/ServiceModule/HomeModule/Home";
import Products from "./ServiceModule/ProductModule/Products";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products/>}/>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
