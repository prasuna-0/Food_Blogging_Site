import api from "./api";

export const rateRecipe = async (recipeId, stars) =>
  (await api.post(`/ratings/${recipeId}`, null, { params: { stars } })).data;
export const getUserRating = async (recipeId, token) => {
  try {
    const res = await api.get(`/ratings/${recipeId}/my`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data; // { stars: number }
  } catch (err) {
    console.error("Failed to fetch user rating:", err);
    return null;
  }
};