
import { useState, useEffect } from "react";
import { reactRecipe, getUserReaction } from "../API/apiReactions";
import { useAuth } from "../Context/AuthContext";

function Reactions({ recipeId, initialLikes, initialDislikes }) {
  const { user, token } = useAuth();
  const [likes, setLikes] = useState(initialLikes);
  const [dislikes, setDislikes] = useState(initialDislikes);
  const [userReaction, setUserReaction] = useState(null); // Track user's reaction

  useEffect(() => {
    if (!user || !token) return;

    const fetchReaction = async () => {
      try {
        const res = await getUserReaction(recipeId, token); // GET /reactions/{recipeId}/my
        setUserReaction(res?.type || null);
      } catch (err) {
        console.error("Failed to fetch user reaction:", err);
      }
    };

    fetchReaction();
  }, [user, token, recipeId]);

  const handleReact = async (type) => {
    if (!user) return alert("You must be logged in to react");
    if (userReaction) return; // Already reacted, do nothing

    try {
      await reactRecipe(recipeId, type, token);
      if (type === "Like") setLikes((prev) => prev + 1);
      if (type === "Dislike") setDislikes((prev) => prev + 1);
      setUserReaction(type); // Lock further reactions
    } catch (err) {
      console.error("Failed to react:", err);
      alert("Failed to register reaction");
    }
  };

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <button
        onClick={() => handleReact("Like")}
        disabled={!!userReaction}
        style={{
          cursor: userReaction ? "not-allowed" : "pointer",
          color: userReaction === "Like" ? "green" : "black",
        }}
      >
        👍 {likes}
      </button>
      <button
        onClick={() => handleReact("Dislike")}
        disabled={!!userReaction}
        style={{
          cursor: userReaction ? "not-allowed" : "pointer",
          color: userReaction === "Dislike" ? "red" : "black",
        }}
      >
        👎 {dislikes}
      </button>
    </div>
  );
}

export default Reactions;
