import React from 'react'
import { useNavigate } from 'react-router-dom';
import Form from './Form'
import Momo from '../Images/Momo.jpeg';
import Pasta from '../Images/Pasta.jpeg';
import salad from '../Images/salad.jpg';
import Rice from '../Images/Rice.jpg';
import sandwich from '../Images/sandwich.jpeg';
import cake from '../Images/cake.jpeg';
import appetizers from '../Images/appetizers.jpeg';
import drink from '../Images/drink.jpeg';
import cooking from '../Images/cook.jpeg';
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { getAllRecipes } from "../API/apiRecipes";
import { Link } from "react-router-dom";

export default function Home() {
    const [recipes, setRecipes] = useState([]);

  useEffect(() => { getAllRecipes().then(setRecipes); }, []);

  const navigate = useNavigate();

  return (
    <>
      <div>
        <div style={{ textAlign: "center",color: "purple",fontFamily:'Great Vibes, cursive' }}>
          <h3>Bringing Recipes to Life~</h3>
        </div>

        {/* Recipe Thumbnails */}
        <div className='image-row'>
          <div style={{ textAlign: "center" }}>
            <img src={Momo} alt=''/>
            <h5>Momo Recipe</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={Pasta} alt=''/>
            <h5>Pasta Recipe</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={salad} alt=''/>
            <h5>Salad</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={Rice} alt=''/>
            <h5>Dinner Recipe</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={sandwich} alt=''/>
            <h5>Sandwich Recipe</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={drink} alt=''/>
            <h5>Drinks</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={cake} alt=''/>
            <h5>Cake Recipe</h5>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={appetizers} alt=''/>
            <h5>Appetizers Recipe</h5>
          </div>
        </div>
    <div>
      <h1>All Recipes</h1>
      <ul>
        {recipes.map(r => (
          <li key={r.id}>
            <Link to={`/recipes/${r.id}`}>{r.title}</Link>
            | {r.category} | {r.averageRating.toFixed(1)}⭐
          </li>
        ))}
      </ul>
    </div>
        {/* More Recipes Button */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
          <button
            type="button"
            style={{
              backgroundColor: "purple",
              border: "2px solid #D8BFD8",
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "1rem",
              cursor: "pointer",
              color:'white'
            }}
            onClick={() => navigate('/recipes')}
          >
            More Recipes...
          </button>
        </div>

        {/* About Me Card */}
        <div className="card mb-3"
          style={{
            border: "2px solid #D8BFD8",
            backgroundColor: "rgb(210, 191, 224)",
            width:'700px',
            height:'400px',
            marginLeft:'300px',
            marginTop:'50px'
          }}>
          <div className="row g-0">
            <div className="col-md-4">
              <img src={cooking} className="img-fluid rounded-start"
                style={{width:'600px',height:'250px',marginTop:'60px',marginLeft:'10px',borderRadius:'10px'}}
                alt="..."
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h3 className="card-title" style={{marginTop:'50px',marginLeft:'50px'}}>Foodie Who Loves To Experiment</h3>
                <p className="card-text"
                  style={{ marginTop: "16px", marginLeft:'43px', textAlign: "justify",color:'rgb(4, 21, 62)'}}>
                  Hi there! I’m Olivia, a passionate home cook, food lover, and the heart behind this blog.
                  Cooking has always been my love language — a way to connect, celebrate, and comfort. 
                  Here, I share my favorite recipes, kitchen adventures, and stories that make each dish special. 
                  Let’s cook, laugh, and savor every bite together!
                </p>
              </div>
            </div>
          </div>

          {/* About Me Button */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
            <button
              type="button"
              style={{
                width:'140px',
                height:'40px',
                border: "2px solid #D8BFD8",
                backgroundColor: "purple",
                padding: "5px 20px",
                borderRadius: "8px",
                fontSize: "1rem",
                cursor: "pointer",
                marginLeft:'430px',
                color:'white'
              }}
              onClick={() => navigate('/about')}
            >
              About Me
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <Form/>
        </div>

        {/* Footer */}
        <div>
          <Footer/>
        </div>
      </div>
    </>
  )
}

