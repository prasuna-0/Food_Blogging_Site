import React from "react";
import { useNavigate } from "react-router-dom";
import cooking from '../Images/cooking.jpeg';
import '../Components/StartHere.css';
import Footer from "./Footer";

export default function StartHere() {
  const navigate = useNavigate();

  return (
    <>
    <div className="start-here-page">
      <h1 className="start-title">Welcome to My Food Blog!</h1>

      <div className="intro-section">
        <img src={cooking} alt="Cooking" className="intro-image" />
        <p className="intro-text">
          Hi there! I’m Olivia, a passionate home cook and foodie. On this blog, you’ll find delicious recipes, cooking tips, and inspiration to create amazing meals at home.  
          Start exploring recipes, share your favorites, and join our community of food lovers!
        </p>
      </div>

      <div className="start-buttons">
        <button onClick={() => navigate("/recipes")} className="start-btn">
          Explore Recipes
        </button>
        <button onClick={() => navigate("/about")} className="start-btn secondary">
          About Me
        </button>
        <button onClick={() => navigate("/register")} className="start-btn secondary">
  Join the Community
</button>
      </div>
    </div>
    <div>
                  <Footer/>
                </div>
                </>
  );
}
