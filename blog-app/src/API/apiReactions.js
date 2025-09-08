import api from "./api";

export const reactRecipe = async (recipeId, type) =>
  (await api.post(`/reactions/${recipeId}`, null, { params: { type } })).data;
export const getUserReaction = async (recipeId, token) => {
  try {
    const res = await api.get(`/reactions/${recipeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data; // should return { type: "Like" } or { type: "Dislike" } or null
  } catch (err) {
    console.error("Failed to get user reaction:", err);
    return null;
  }
};