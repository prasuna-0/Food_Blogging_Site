import React, { useEffect, useState } from "react";
import { getAllRecipes } from "../API/apiRecipes";
import RecipeCard from "../Components/RecipeCard";
import "../Components/Recipes.css"; // Optional CSS

function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async () => {
    try {
      const data = await getAllRecipes();
      setRecipes(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load recipes");
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div>
      
    </div>
  );
}

export default RecipeList;
