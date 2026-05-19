import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../images/DEEP TEC LOGO-14.png";

export default function Navbar() {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar6">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <img src={logo} alt="Deep Tec Solar" />
        </Link>

        <div className="search">
          <input type="search" placeholder="Search..." aria-label="Search" />
        </div>

        <div className="actions">
          {isAdmin ? (
            <>
              <Link to="/admin" className="admin-link">
                Dashboard
              </Link>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="login-btn">
              Login as Admin
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
