import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../App";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          <span className="brand-icon">🛡️</span>
          <span className="brand-text">Safe Haven</span>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/login" className="nav-link">Login</Link>
        {user && (
          <>
            {user.role === "admin" && <Link to="/admin" className="nav-link">Admin</Link>}
            {user.role === "survivor" && <Link to="/survivor" className="nav-link">Dashboard</Link>}
            {user.role === "counsellor" && <Link to="/counsellor" className="nav-link">Dashboard</Link>}
            {user.role === "legal" && <Link to="/legal" className="nav-link">Dashboard</Link>}
            <button onClick={handleLogout} className="nav-link logout-btn">Logout</button>
          </>
        )}
      </div>
      <Link to="/register">Register</Link>
    </nav>
  );
}

export default Navbar;
