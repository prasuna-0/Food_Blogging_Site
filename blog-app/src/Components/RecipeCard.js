
import { useState, useEffect } from "react";
import { useAuth } from "../Context/AuthContext";
import { reactRecipe, getUserReaction } from "../API/apiReactions";

export default function RecipeCard({ recipe, refresh }) {
  const { user, token } = useAuth();
  const [likes, setLikes] = useState(recipe.likesCount || 0);
  const [dislikes, setDislikes] = useState(recipe.dislikesCount || 0);
  const [userReaction, setUserReaction] = useState(null);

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

      if (refresh) refresh(); 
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
