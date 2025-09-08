import api from "./api";

export const getCommentsByRecipe = async (recipeId) => (await api.get(`/comments/recipe/${recipeId}`)).data;
export const addComment = async (comment, token) =>
  (await api.post("/comments", comment, {
    headers: { Authorization: `Bearer ${token}` },
  })).data;

export const deleteComment = async (id, token) =>
  await api.delete(`/comments/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

