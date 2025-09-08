import { useState, useEffect } from "react";
import { rateRecipe, getUserRating } from "../API/apiRatings";
import { useAuth } from "../Context/AuthContext";

function Rating({ recipeId, initialAvg, initialCount }) {
  const { user, token } = useAuth();
  const [avg, setAvg] = useState(initialAvg);
  const [count, setCount] = useState(initialCount);
  const [stars, setStars] = useState(0);
  const [disabled, setDisabled] = useState(false);

  // Fetch user's existing rating
  useEffect(() => {
    const fetchRating = async () => {
      if (!user || !token) return;
      try {
        const res = await getUserRating(recipeId, token);
        if (res?.stars) {
          setStars(res.stars);
          setDisabled(true); // prevent multiple ratings
        }
      } catch (err) {
        console.error("Failed to fetch user rating:", err);
      }
    };
    fetchRating();
  }, [recipeId, user, token]);

  const handleRate = async (value) => {
    if (!user) return alert("Login to rate");
    if (disabled) return; // already rated

    try {
      await rateRecipe(recipeId, value, token); // pass token
      setStars(value);
      setAvg((avg * count + value) / (count + 1));
      setCount(count + 1);
      setDisabled(true);
    } catch (err) {
      console.error("Failed to rate recipe:", err);
      alert("Failed to submit rating");
    }
  };

  return (
    <div className="rating-container">
      {Array.from({ length: 5 }, (_, i) => i + 1).map(i => (
        <span
          key={i}
          style={{
            cursor: disabled ? "not-allowed" : "pointer",
            color: i <= stars ? "gold" : "lightgray",
            fontSize: "1.5rem",
            marginRight: "5px",
          }}
          onClick={() => !disabled && handleRate(i)}
        >
          ★
        </span>
      ))}
      <span style={{ marginLeft: "10px" }}>
        ({count} rating{count !== 1 ? "s" : ""}, Avg: {avg.toFixed(1)})
      </span>
    </div>
  );
}

export default Rating;


