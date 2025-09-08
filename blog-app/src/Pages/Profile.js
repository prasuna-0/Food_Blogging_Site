import React from "react";
import girl from '../Images/girl.jpeg';
import Footer from "./Footer";
export default function Profile() {
  return (
    <>
    <div style={{ maxWidth: "700px", margin: "40px auto", textAlign: "center" }}>
      <img
        src={girl}
        alt="profile"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          border: "3px solid #b6a1ce",
          objectFit: "cover",
          marginBottom: "20px"
        }}
      />
      <h2 style={{ color: "black" }}>Diana Hadid</h2>
      <p style={{ color: "#444", marginBottom: "15px" }}>
        Food Blogger | Recipe Creator | Coffee Lover ☕
      </p>
      <h4 style={{ marginTop: "20px" }}>My Favorite Dishes:</h4>
      <ul style={{ listStyle: "none", padding: 0, color: "#333" }}>
        <li>🍕 Homemade Pizza</li>
        <li>🍛 Thai Green Curry</li>
        <li>🍫 Chocolate Lava Cake</li>
      </ul>
    </div>
    <div>
              <Footer/>
            </div>
    </>
  );
}
