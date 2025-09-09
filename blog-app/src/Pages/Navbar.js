import React from 'react'
import { Link } from 'react-router-dom';
import {useNavigate } from 'react-router-dom';

export default function Navbar() {
   const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem("token"); 
    const handleLogout = () => {
    if (isLoggedIn) {
      localStorage.removeItem("token");
      alert("You have been logged out.");
      navigate("/login"); 
    } else {
      alert("You are logging in!");
      navigate("/login"); 
    }
  };
  return (
    <>
    <div class="alert alert-info alert-dismissible fade show" role="alert">
  <strong>Join Now!</strong> Try our Recipes.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
    <div>
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#d5b1d5ff" }}>
  <div className="container-fluid">
    <a
      className="navbar-brand"
      href="#"
      style={{ color: "purple", fontFamily: "cursive" }}
    >
      <strong>Savorly </strong>
    </a>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/about">
            About
          </Link>
        </li>
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/recipes">
            Recipes
          </Link>
        </li>
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/starthere">
            Start Here
          </Link>
        </li>
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/profile">
            Profile
          </Link>
        </li>
      </ul>

         <button
            onClick={handleLogout}
            className="btn btn-outline-danger ms-auto"
            style={{ borderRadius: "20px" }}
          >
            {isLoggedIn ? "LogOut" : "LogIn"}
          </button>
      
    </div>
  </div>
</nav>
    </div>
    
    </>
  )
}
