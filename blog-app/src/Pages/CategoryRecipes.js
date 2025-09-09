
import { useEffect, useState } from "react";
import { getRecipesByCategory } from "../API/apiCategories";

function CategoryRecipes({ categoryId }) {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    getRecipesByCategory(categoryId).then(setRecipes);
  }, [categoryId]);

  return (
    <div>
      <h2>Recipes in this category</h2>
      <ul>
        {recipes.map(r => (
          <li key={r.id}>{r.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryRecipes;
