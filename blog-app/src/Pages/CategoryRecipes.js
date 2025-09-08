// import { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { getRecipesByCategory } from "../API/apiCategories";

// function CategoryRecipes() {
//   const { id } = useParams();
//   const [recipes, setRecipes] = useState([]);

//   useEffect(() => {
//     getRecipesByCategory(id).then(setRecipes);
//   }, [id]);

//   return (
//     <div>
//       <h2>Recipes in this Category</h2>
//       {recipes.length === 0 && <p>No recipes found.</p>}
//       <ul>
//         {recipes.map((r) => (
//           <li key={r.id}>
//             <Link to={`/recipes/${r.id}`}>{r.title}</Link> | Author: {r.author} | Rating: {r.averageRating || 0}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default CategoryRecipes;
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
