import { useEffect, useState } from "react";
import { getCommentsByRecipe, addComment, deleteComment } from "../API/apiComments";

function Comments({ recipeId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const fetchComments = async () => setComments(await getCommentsByRecipe(recipeId));

  useEffect(() => { fetchComments(); }, [recipeId]);

  const handleAdd = async () => {
    if (!text) return;
    await addComment({ content: text, recipeId });
    setText("");
    fetchComments();
  };

  const handleDelete = async (id) => { await deleteComment(id); fetchComments(); };

  return (
    <div>
      <h3>Comments</h3>
      {comments.map(c => (
        <div key={c.id}>
          <p>{c.content}</p>
          <small>{c.user}</small>
          <button onClick={() => handleDelete(c.id)}>Delete</button>
        </div>
      ))}
      <textarea value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAdd}>Post Comment</button>
    </div>
  );
}

export default Comments;
