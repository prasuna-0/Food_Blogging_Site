// import { useEffect, useState } from "react";
// import { getAllRecipes, reactRecipe } from "../API/apiRecipes";
// import { useNavigate } from "react-router-dom";
// import Footer from "./Footer";
// import { useAuth } from "../Context/AuthContext"; // Assuming you have AuthContext
// import "../Components/Recipes.css";

// export default function Recipes() {
//   const [recipes, setRecipes] = useState([]);
//   const navigate = useNavigate();
//   const { user } = useAuth(); // get current logged-in user

//   // const images = {
//   //   1: require("../Images/Momo.jpeg"),
//   //   2: require("../Images/Pasta.jpeg"),
//   //   3: require("../Images/salad.jpg"),
//   //   4: require("../Images/Rice.jpg"),
//   //   5: require("../Images/sandwich.jpeg"),
//   //   6: require("../Images/drink.jpeg"),
//   //   7: require("../Images/cake.jpeg"),
//   //   8: require("../Images/appetizers.jpeg"),
//   // };

//   useEffect(() => {
//     fetchRecipes();
//   }, []);

//   const fetchRecipes = async () => {
//     try {
//       const data = await getAllRecipes();
//       setRecipes(data);
//     } catch (err) {
//       console.error("Failed to fetch recipes:", err);
//     }
//   };

//   const handleReaction = async (id, type) => {
//     if (!user) {
//       alert("You must be logged in to like or dislike recipes.");
//       return;
//     }
//     try {
//       await reactRecipe(id, type);
//       fetchRecipes();
//     } catch (err) {
//       console.error("Failed to react:", err);
//     }
//   };

//   return (
//     <>
//       <div>
//         <h2 style={{ color: "purple", textAlign: "center", marginTop: "20px" }}>
//           All Recipes
//         </h2>
//         <div className="recipes-container">
//           {recipes.map((recipe) => (
//             <div key={recipe.id} className="recipe-card">
//               <img
//                 src={
//                   recipe.imageUrl
//                     ? `http://localhost:5091${recipe.imageUrl}`
//                     : "https://via.placeholder.com/300x200?text=No+Image"
//                 }
//                 alt={recipe.title}
//               />
//               <h4>{recipe.title}</h4>

//               {/* Only show reactions for logged-in users */}
//               {user && (
//                 <div className="reactions">
//                   <button onClick={() => handleReaction(recipe.id, "Like")}>
//                     👍 {recipe.likesCount || 0}
//                   </button>
//                   <button onClick={() => handleReaction(recipe.id, "Dislike")}>
//                     👎 {recipe.dislikesCount || 0}
//                   </button>
//                 </div>
//               )}

//               <button
//                 className="view-button"
//                 onClick={() =>
//                   navigate(`/recipes/${recipe.id}`, { state: { recipe } })
//                 }
//               >
//                 View Recipe
//               </button>
//             </div>
//           ))}
//         </div>
//          <Footer />
//       </div>
      
//     </>
//   );
// }
import { useEffect, useState } from "react";
import { getAllRecipes, reactRecipe } from "../API/apiRecipes";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useAuth } from "../Context/AuthContext";
import "../Components/Recipes.css";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const data = await getAllRecipes();
      setRecipes(data);
    } catch (err) {
      console.error("Failed to fetch recipes:", err);
    }
  };

  const handleReaction = async (id, type) => {
    if (!user) {
      alert("You must be logged in to like or dislike recipes.");
      return;
    }
    try {
      await reactRecipe(id, type);
      fetchRecipes();
    } catch (err) {
      console.error("Failed to react:", err);
    }
  };

  return (
    <div className="recipes-page">
      <h2 style={{ color: "purple", textAlign: "center", marginTop: "20px" }}>
        All Recipes
      </h2>

      <div className="recipes-container">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <img
              src={
                recipe.imageUrl
                  ? `http://localhost:5091${recipe.imageUrl}`
                  : "https://via.placeholder.com/300x200?text=No+Image"
              }
              alt={recipe.title}
            />
            <h4>{recipe.title}</h4>

            {user && (
              <div className="reactions">
                <button onClick={() => handleReaction(recipe.id, "Like")}>
                  👍 {recipe.likesCount || 0}
                </button>
                <button onClick={() => handleReaction(recipe.id, "Dislike")}>
                  👎 {recipe.dislikesCount || 0}
                </button>
              </div>
            )}

            <button
              className="view-button"
              onClick={() =>
                navigate(`/recipes/${recipe.id}`, { state: { recipe } })
              }
            >
              View Recipe
            </button>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
