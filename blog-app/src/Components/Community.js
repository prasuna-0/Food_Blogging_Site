import React, { useState } from "react";
import './Community.css';

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if(newPost.trim() !== ""){
      setPosts([{ id: Date.now(), text: newPost }, ...posts]);
      setNewPost("");
    }
  }

  return (
    <div className="community-page">
      <h1 className="community-title">Join Our Foodie Community</h1>
      <p className="community-intro">
        Connect with fellow food lovers! Share your favorite recipes, cooking tips, and experiences.
      </p>

      <div className="post-form">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Share your tip, recipe, or question..."
        />
        <button onClick={handlePostSubmit}>Post</button>
      </div>

      <div className="posts-list">
        {posts.length === 0 && <p>No posts yet. Be the first to share!</p>}
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            {post.text}
          </div>
        ))}
      </div>
    </div>
  );
}
