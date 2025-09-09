
import api from "./api"; 

export const getAllRecipes = async () => {
  const res = await api.get("/recipes");
  return res.data;
};

export const getRecipeById = async (id) => {
  const res = await api.get(`/recipes/${id}`);
  return res.data;
};

export const createRecipe = async (data, imageFile) => {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("instructions", data.instructions);
  formData.append("categoryId", data.categoryId);
  if (imageFile) formData.append("ImageFile", imageFile);

  const res = await api.post("/recipes", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateRecipe = async (id, data, imageFile) => {
  const formData = new FormData();
  formData.append("id", id);
  formData.append("title", data.title);
  formData.append("instructions", data.instructions);
  formData.append("categoryId", data.categoryId);
  if (imageFile) formData.append("ImageFile", imageFile);

  await api.put(`/recipes/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const deleteRecipe = async (id) => {
  await api.delete(`/recipes/${id}`);
};


export const reactRecipe = async (recipeId, type) => {
  const res = await api.post(`/reactions/${recipeId}?type=${type}`);
  return res.data;
};

