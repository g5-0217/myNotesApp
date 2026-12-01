import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">NEXUS</Link>

      <div className="navlinks">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/features">Features</Link>
        <Link to="/about">About</Link>
        <Link to="/register" className="register-btn">Register</Link>
      </div>
    </nav>
  );
}