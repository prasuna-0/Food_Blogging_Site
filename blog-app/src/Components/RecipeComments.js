import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../API/api";
import { useAuth } from "../Context/AuthContext";

export default function RecipeComments() {
  const { id: recipeId } = useParams(); 
  const { user, token } = useAuth();

  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/recipe/${recipeId}`);
      setComments(res.data);
    } catch (err) {
      console.error("Failed to fetch comments:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [recipeId]);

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
      fetchComments();
    } catch (err) {
      console.error("Failed to add comment:", err.response?.data || err.message);
      alert("Failed to add comment. Make sure content is not empty.");
    }
  };

  const handleDeleteComment = async (id) => {
    if (!token) return alert("Login required");
    if (!window.confirm("Are you sure you want to delete this comment?")) return;

    try {
      await api.delete(`/comments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchComments();
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      alert("Failed to delete comment.");
    }
  };

  const handleEditClick = (comment) => {
    setEditingCommentId(comment.id);
    setEditingContent(comment.content);
  };

  const handleEditSubmit = async (id) => {
    if (!token) return alert("Login required");
    if (!editingContent.trim()) return alert("Comment cannot be empty");

    try {
      await api.put(
        `/comments/${id}`,
        { content: editingContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingCommentId(null);
      setEditingContent("");
      fetchComments();
    } catch (err) {
      console.error("Edit failed:", err.response?.data || err.message);
      alert("Failed to edit comment.");
    }
  };

  return (
    <div className="recipe-comments">
      <h3>Comments ({comments.length})</h3>

      {user && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write your comment..."
            rows={3}
            style={{ width: "100%" }}
          />
          <button onClick={handleAddComment}>Add Comment</button>
        </div>
      )}

      <div className="comments-list">
        {comments.length === 0 && <p>No comments yet.</p>}
        {comments.map((c) => (
          <div key={c.id} className="comment-card">
            <p>
              <strong>{c.user.fullName || c.user.username}:</strong>
            </p>

            {editingCommentId === c.id ? (
              <>
                <textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                />
                <button onClick={() => handleEditSubmit(c.id)}>Save</button>
                <button onClick={() => setEditingCommentId(null)}>Cancel</button>
              </>
            ) : (
              <p>{c.content}</p>
            )}

            <p style={{ fontSize: "0.8rem", color: "#888" }}>
              {new Date(c.createdAt).toLocaleString()}
            </p>

            {user && (user.id === c.user.id || user.role === "Admin") && editingCommentId !== c.id && (
              <div className="comment-actions">
                <button onClick={() => handleEditClick(c)}>Edit</button>
                <button onClick={() => handleDeleteComment(c.id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
