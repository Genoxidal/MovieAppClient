import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getToken, removeToken } from '../utils/auth';
import { jwtDecode } from "jwt-decode"; // ✅


export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();
  let isLoggedIn = false;
  let isAdmin = false;

  if (token) {
    const decoded = jwtDecode(token);
    isLoggedIn = true;
    isAdmin = decoded.isAdmin;
  }

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
  <Link className="navbar-brand" to="/">🎬 Movie Catalog</Link>

  {/* ✅ Toggle button for mobile */}
  <button
    className="navbar-toggler"
    type="button"
    data-bs-toggle="collapse"
    data-bs-target="#navbarNav"
    aria-controls="navbarNav"
    aria-expanded="false"
    aria-label="Toggle navigation"
  >
    <span className="navbar-toggler-icon"></span>
  </button>

  {/* ✅ Ensure ID matches toggle target */}
  <div className="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav ms-auto">
      <li className="nav-item">
        <Link className="nav-link" to="/">Home</Link>
      </li>

      {isAdmin && (
        <li className="nav-item">
          <Link className="nav-link" to="/admin">Admin Dashboard</Link>
        </li>
      )}

      {!isLoggedIn && (
        <>
          <li className="nav-item">
            <Link className="nav-link" to="/login">Login</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/register">Register</Link>
          </li>
        </>
      )}

      {isLoggedIn && (
        <li className="nav-item">
          <button onClick={handleLogout} className="btn btn-outline-light btn-sm ms-3">
            Logout
          </button>
        </li>
      )}
    </ul>
  </div>
</nav>

  );
}
