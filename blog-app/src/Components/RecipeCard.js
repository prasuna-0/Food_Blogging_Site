// import React from "react";
// import { reactRecipe } from "../API/apiRecipes";

// function RecipeCard({ recipe, refresh }) {
//   const handleReaction = async (type) => {
//     try {
//       await reactRecipe(recipe.Id, type);
//       refresh(); // Refresh recipe data after reaction
//     } catch (err) {
//       console.error(err);
//       alert("Failed to react: " + err.response?.data || err.message);
//     }
//   };

//   return (
//     <div className="recipe-card">
//       <h3>{recipe.Title}</h3>
//       <p>{recipe.Instructions}</p>
//       <div className="reactions">
//         <button onClick={() => handleReaction("Like")}>
//           👍 {recipe.LikesCount}
//         </button>
//         <button onClick={() => handleReaction("Dislike")}>
//           👎 {recipe.DislikesCount}
//         </button>
//       </div>
//     </div>
//   );
// }

// export default RecipeCard;
import { useState, useEffect } from "react";
import { useAuth } from "../Context/AuthContext";
import { reactRecipe, getUserReaction } from "../API/apiReactions";

export default function RecipeCard({ recipe, refresh }) {
  const { user, token } = useAuth();
  const [likes, setLikes] = useState(recipe.likesCount || 0);
  const [dislikes, setDislikes] = useState(recipe.dislikesCount || 0);
  const [userReaction, setUserReaction] = useState(null);

  // Fetch user's reaction for this recipe
  useEffect(() => {
    if (user && token) {
      const fetchReaction = async () => {
        try {
          const res = await getUserReaction(recipe.id, token);
          setUserReaction(res?.type || null);
        } catch (err) {
          console.error("Failed to fetch user reaction:", err);
        }
      };
      fetchReaction();
    }
  }, [user, token, recipe.id]);

  const handleReact = async (type) => {
    if (!user) return alert("Login required to react");
    if (userReaction) return alert("You can only react once");

    try {
      await reactRecipe(recipe.id, type, token);
      if (type === "Like") setLikes((prev) => prev + 1);
      if (type === "Dislike") setDislikes((prev) => prev + 1);
      setUserReaction(type);

      if (refresh) refresh(); // optional: refresh parent list
    } catch (err) {
      console.error("Failed to react:", err);
    }
  };

  return (
    <div className="recipe-card">
      <img
        src={
          recipe.imageUrl
            ? `http://localhost:5091${recipe.imageUrl}`
            : "https://via.placeholder.com/300x200?text=No+Image"
        }
        alt={recipe.title}
      />
      <h4>{recipe.title}</h4>

      {/* Reactions */}
      {user && (
        <div className="reactions">
          <button
            onClick={() => handleReact("Like")}
            disabled={!!userReaction}
            style={{ color: userReaction === "Like" ? "green" : "black" }}
          >
            👍 {likes}
          </button>
          <button
            onClick={() => handleReact("Dislike")}
            disabled={!!userReaction}
            style={{ color: userReaction === "Dislike" ? "red" : "black" }}
          >
            👎 {dislikes}
          </button>
        </div>
      )}
    </div>
  );
}
