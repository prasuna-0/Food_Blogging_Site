import React from "react";
import "../Components/About.css";
import Footer from "./Footer";
import girl from "../Images/girl.jpeg";
import Form from "./Form";
import foodbanner from "../Images/foodbanner.avif"; // <-- add a food photo in Images folder

export default function About() {
  return (
    <>
      <div className="about-container">
        <div className="about-header">
          <img
            src={girl}
            alt="Profile"
            className="about-image"
          />
          <h1>About Me</h1>
        </div>

        <div className="about-content">
          <p>
            Hi, I’m <strong>Olivia</strong>, the foodie behind this blog!
            Cooking has always been my passion, and I love experimenting with
            new flavors, creating delicious recipes, and sharing them with all
            of you.
          </p>
          <p>
            This blog is all about simple, tasty, and beautiful meals you can
            make at home. From quick weeknight dinners to indulgent desserts, I
            share recipes that bring people together.
          </p>

          <h2>My Mission 🎯</h2>
          <p>
            My goal is to inspire you to try new recipes, cook with love, and
            build memories around the dining table. Food is more than just fuel
            — it’s a way to connect, celebrate, and care for one another.
          </p>

          {/* Contact Form */}
          <div >
            <Form />
          </div>
<h2 style={{textAlign:"center",color:"black"}}>I Love Food!</h2>
          {/* Extra Section */}
          <div className="about-extra">
            <img
              src={foodbanner}
              alt="Food banner"
              className="about-banner"
            />
            <h2>What You’ll Find Here 🍴</h2>
            <p>
              On this blog, I share much more than just recipes. You’ll also
              find:
            </p>
            <ul>
              <li>✅ Step-by-step guides for beginners</li>
              <li>✅ Healthy and budget-friendly meal ideas</li>
              <li>✅ Baking tips, dessert hacks, and kitchen tricks</li>
              <li>✅ Personal stories from my food journey</li>
              <li>✅ Community features where food lovers can connect</li>
            </ul>
            <p>
              Whether you’re just starting out in the kitchen or looking for
              fresh inspiration, this blog is your companion in making cooking
              fun, stress-free, and full of love. 💜
            </p>
          </div>
        </div>
      </div>

      <div>
        <Footer />
      </div>
    </>
  );
}
