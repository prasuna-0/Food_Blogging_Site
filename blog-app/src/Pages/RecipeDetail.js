// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../API/api";
// import { useAuth } from "../Context/AuthContext";
// import Footer from "./Footer";
// import "../Components/RecipeDetail.css";

// export default function RecipeDetail() {
//   const { id: recipeId } = useParams();
//   const { user, token } = useAuth();

//   const [recipe, setRecipe] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState("");
//   const [userReaction, setUserReaction] = useState(null);
//   const [rating, setRating] = useState(0);
//   const [hoverRating, setHoverRating] = useState(0);

//   // Fetch recipe & comments
//   useEffect(() => {
//     const fetchRecipeAndComments = async () => {
//       try {
//         const res = await api.get(`/recipes/${recipeId}`);
//         const data = res.data;

//         data.imageUrl = data.imageUrl
//           ? `http://localhost:5091${data.imageUrl}`
//           : "https://via.placeholder.com/300x200?text=No+Image";
//         data.categoryName = data.categoryName || "Unknown";
//         data.authorName = data.authorName || "Unknown";

//         setRecipe(data);

//         // Fetch comments
//         const commentsRes = await api.get(`/comments/recipe/${recipeId}`);
//         setComments(commentsRes.data);

//         if (user && token) {
//           // Fetch user reaction
//           try {
//             const reactionRes = await api.get(`/reactions/${recipeId}`, {
//               headers: { Authorization: `Bearer ${token}` },
//             });
//             setUserReaction(reactionRes.data?.type || null);
//           } catch { /* ignore if not reacted */ }

//           // Fetch user rating
//           try {
//             const ratingRes = await api.get(`/ratings/${recipeId}/my`, {
//               headers: { Authorization: `Bearer ${token}` },
//             });
//             setRating(ratingRes.data?.stars || 0);
//           } catch { /* ignore if not rated */ }
//         }
//       } catch (err) {
//         console.error("Failed to fetch recipe:", err);
//       }
//     };

//     fetchRecipeAndComments();
//   }, [recipeId, user, token]);

//   // Add comment
//   const handleAddComment = async () => {
//     if (!token) return alert("Login to comment");
//     if (!newComment.trim()) return alert("Comment cannot be empty");

//     try {
//       await api.post(
//         "/comments",
//         { content: newComment, recipeId: parseInt(recipeId) },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setNewComment("");
//       const res = await api.get(`/comments/recipe/${recipeId}`);
//       setComments(res.data);
//     } catch (err) {
//       console.error("Failed to add comment:", err.response?.data || err.message);
//       alert("Failed to add comment.");
//     }
//   };

//   // Delete comment
//   const handleDeleteComment = async (commentId) => {
//     if (!token) return alert("Login required");

//     try {
//       await api.delete(`/comments/${commentId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setComments((prev) => prev.filter((c) => c.id !== commentId));
//     } catch (err) {
//       console.error("Failed to delete comment:", err.response?.data || err.message);
//       alert("Failed to delete comment.");
//     }
//   };

//   // Reaction handler
//   const handleReaction = async (type) => {
//     if (!token) return alert("Login to react");
//     if (userReaction) return; // cannot change

//     try {
//       await api.post(`/reactions/${recipeId}?type=${type}`, null, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setRecipe((prev) => ({
//         ...prev,
//         likesCount: type === "Like" ? prev.likesCount + 1 : prev.likesCount,
//         dislikesCount: type === "Dislike" ? prev.dislikesCount + 1 : prev.dislikesCount,
//       }));

//       setUserReaction(type);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to react.");
//     }
//   };

//   // Rating handler
//   const handleRating = async (star) => {
//     if (!token) return alert("Login to rate");
//     if (rating) return; // cannot change

//     try {
//       await api.post(`/ratings/${recipeId}?stars=${star}`, null, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setRating(star);
//       setRecipe((prev) => ({
//         ...prev,
//         averageRating:
//           ((prev.averageRating || 0) * (prev.ratingsCount || 0) + star) /
//           ((prev.ratingsCount || 0) + 1),
//         ratingsCount: (prev.ratingsCount || 0) + 1,
//       }));
//     } catch (err) {
//       console.error(err);
//       alert("Failed to rate.");
//     }
//   };

//   if (!recipe) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

//   return (
//     <>
//       <div className="recipe-detail-page">
//         <h2 className="recipe-title">{recipe.title}</h2>
//         <div className="recipe-image-wrapper">
//           <img
//             src={recipe.imageUrl}
//             alt={recipe.title}
//             className="recipe-image"
//             style={{ borderRadius: "50%", width: "200px", height: "200px", objectFit: "cover" }}
//           />
//         </div>

//         <div className="recipe-meta">
//           <p><strong>Author:</strong> {recipe.authorName}</p>
//           <p><strong>Category:</strong> {recipe.categoryName}</p>
//         </div>

//         <div className="recipe-instructions">
//           <h3>Instructions</h3>
//           <p>{recipe.instructions}</p>
//         </div>

//         {/* Like/Dislike */}
//         <div className="recipe-stats">
//           <button
//             className={`reaction-btn ${userReaction === "Like" ? "active" : ""}`}
//             onClick={() => handleReaction("Like")}
//           >
//             👍 {recipe.likesCount}
//           </button>
//           <button
//             className={`reaction-btn ${userReaction === "Dislike" ? "active" : ""}`}
//             onClick={() => handleReaction("Dislike")}
//           >
//             👎 {recipe.dislikesCount}
//           </button>
//         </div>

//         {/* Rating */}
//         <div className="rating-stars">
//           {[1, 2, 3, 4, 5].map((star) => (
//             <span
//               key={star}
//               style={{
//                 color: (hoverRating || rating) >= star ? "gold" : "lightgray",
//                 cursor: rating ? "default" : "pointer",
//                 fontSize: "1.5rem",
//                 marginRight: "5px",
//               }}
//               onClick={() => handleRating(star)}
//               onMouseEnter={() => !rating && setHoverRating(star)}
//               onMouseLeave={() => !rating && setHoverRating(0)}
//             >
//               ★
//             </span>
//           ))}
//           <span style={{ marginLeft: "10px" }}>
//             ({recipe.ratingsCount || 0} ratings)
//           </span>
//         </div>

//         {/* Comments */}
//         <div className="comments-section">
//           <h3>Comments ({comments.length})</h3>
//           {comments.length === 0 && <p>No comments yet.</p>}
//           {comments.map((c) => (
//             <div key={c.id} className="comment">
//               <strong>{c.username}</strong>: {c.content}
//               {user && (user.id === c.userId || user.role === "Admin") && (
//                 <button
//                   onClick={() => handleDeleteComment(c.id)}
//                   style={{ marginLeft: "10px", color: "white" }}
//                 >
//                   Delete
//                 </button>
//               )}
//             </div>
//           ))}

//           {user ? (
//             <div className="add-comment">
//               <textarea
//                 value={newComment}
//                 onChange={(e) => setNewComment(e.target.value)}
//                 placeholder="Write your comment..."
//                 rows={3}
//                 style={{ width: "100%" }}
//               />
//               <button onClick={handleAddComment}>Add Comment</button>
//             </div>
//           ) : (
//             <p>Login to add a comment</p>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../API/api";
import { useAuth } from "../Context/AuthContext";
import Footer from "./Footer";
import "../Components/RecipeDetail.css";

export default function RecipeDetail() {
  const { id: recipeId } = useParams();
  const { user, token } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [userReaction, setUserReaction] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // Fetch recipe, comments, user reaction & rating
  useEffect(() => {
    const fetchRecipeAndComments = async () => {
      try {
        const res = await api.get(`/recipes/${recipeId}`);
        const data = res.data;

        data.imageUrl = data.imageUrl
          ? `http://localhost:5091${data.imageUrl}`
          : "https://via.placeholder.com/300x200?text=No+Image";
        data.categoryName = data.categoryName || "Unknown";
        data.authorName = data.authorName || "Unknown";

        setRecipe(data);

        const commentsRes = await api.get(`/comments/recipe/${recipeId}`);
        setComments(commentsRes.data);

        if (user && token) {
          // Get user reaction
          try {
            const reactionRes = await api.get(`/reactions/${recipeId}`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            setUserReaction(reactionRes.data?.type || null);
          } catch {}

          // Get user rating
          try {
            const ratingRes = await api.get(`/ratings/${recipeId}/my`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            setRating(ratingRes.data?.stars || 0);
          } catch {}
        }
      } catch (err) {
        console.error("Failed to fetch recipe:", err);
      }
    };

    fetchRecipeAndComments();
  }, [recipeId, user, token]);

  // Add comment
  const handleAddComment = async () => {
    if (!token) return alert("Login to comment");
    if (!newComment.trim()) return alert("Comment cannot be empty");

    try {
      await api.post(
        "/comments",
        { content: newComment, recipeId: parseInt(recipeId) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment("");
      const res = await api.get(`/comments/recipe/${recipeId}`);
      setComments(res.data);
    } catch (err) {
      console.error("Failed to add comment:", err.response?.data || err.message);
      alert("Failed to add comment.");
    }
  };

  // Delete comment
  const handleDeleteComment = async (commentId) => {
    if (!token) return alert("Login required");
    try {
      await api.delete(`/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      console.error("Failed to delete comment:", err.response?.data || err.message);
      alert("Failed to delete comment.");
    }
  };

  // Reaction
  const handleReaction = async (type) => {
    if (!token) return alert("Login to react");
    if (userReaction) return; // cannot change

    try {
      await api.post(`/reactions/${recipeId}?type=${type}`, null, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRecipe((prev) => ({
        ...prev,
        likesCount: type === "Like" ? prev.likesCount + 1 : prev.likesCount,
        dislikesCount: type === "Dislike" ? prev.dislikesCount + 1 : prev.dislikesCount,
      }));

      setUserReaction(type);
    } catch (err) {
      console.error(err);
      alert("Failed to react.");
    }
  };

  // Rating
  const handleRating = async (star) => {
    if (!token) return alert("Login to rate");
    if (rating) return; // cannot change

    try {
      await api.post(`/ratings/${recipeId}?stars=${star}`, null, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRating(star);
      setRecipe((prev) => ({
        ...prev,
        averageRating:
          ((prev.averageRating || 0) * (prev.ratingsCount || 0) + star) /
          ((prev.ratingsCount || 0) + 1),
        ratingsCount: (prev.ratingsCount || 0) + 1,
      }));
    } catch (err) {
      console.error(err);
      alert("Failed to rate.");
    }
  };

  if (!recipe) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  return (
    <>
      <div className="recipe-detail-page">
        <h2 className="recipe-title">{recipe.title}</h2>
        <div className="recipe-image-wrapper">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="recipe-image"
            style={{ borderRadius: "50%", width: "200px", height: "200px", objectFit: "cover" }}
          />
        </div>

        <div className="recipe-meta">
          <p><strong>Author:</strong> {recipe.authorName}</p>
          <p><strong>Category:</strong> {recipe.categoryName}</p>
        </div>

        <div className="recipe-instructions">
          <h3>Instructions</h3>
          <p>{recipe.instructions}</p>
        </div>

       {/* Like/Dislike */}
<div className="recipe-stats">
  <button
    className={`reaction-btn ${userReaction === "Like" ? "active" : ""}`}
    onClick={() => handleReaction("Like")}
    disabled={!!userReaction} // disable if already reacted
    style={{
      cursor: userReaction ? "not-allowed" : "pointer",
      color: userReaction === "Like" ? "green" : "black",
    }}
  >
    👍 {recipe.likesCount}
  </button>
  <button
    className={`reaction-btn ${userReaction === "Dislike" ? "active" : ""}`}
    onClick={() => handleReaction("Dislike")}
    disabled={!!userReaction} // disable if already reacted
    style={{
      cursor: userReaction ? "not-allowed" : "pointer",
      color: userReaction === "Dislike" ? "red" : "black",
    }}
  >
    👎 {recipe.dislikesCount}
  </button>
</div>


        {/* Rating */}
        <div className="rating-stars">
  {[1, 2, 3, 4, 5].map((star) => (
    <span
      key={star}
      style={{
        color: (hoverRating || rating) >= star ? "gold" : "lightgray",
        cursor: rating ? "not-allowed" : "pointer", // disable cursor if already rated
        fontSize: "1.5rem",
        marginRight: "5px",
      }}
      onClick={() => !rating && handleRating(star)} // prevent click if already rated
      onMouseEnter={() => !rating && setHoverRating(star)}
      onMouseLeave={() => !rating && setHoverRating(0)}
    >
      ★
    </span>
  ))}
  <span style={{ marginLeft: "10px" }}>
    ({recipe.ratingsCount || 0} rating{(recipe.ratingsCount || 0) !== 1 ? "s" : ""})
  </span>
</div>


        {/* Comments */}
        <div className="comments-section">
          <h3>Comments ({comments.length})</h3>
          {comments.length === 0 && <p>No comments yet.</p>}
          {comments.map((c) => (
            <div key={c.id} className="comment">
              <strong>{c.username}</strong>: {c.content}
              {user && (user.id === c.userId || user.role === "Admin") && (
                <button onClick={() => handleDeleteComment(c.id)}>Delete</button>
              )}
            </div>
          ))}

          {user ? (
            <div className="add-comment">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment..."
                rows={3}
              />
              <button onClick={handleAddComment}>Add Comment</button>
            </div>
          ) : (
            <p>Login to add a comment</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
