// import api from "./api";

// export const getAllCategories = async () => (await api.get("/categories")).data;
// export const getCategory = async (id) => (await api.get(`/categories/${id}`)).data;
// export const getRecipesByCategory = async (id) =>
//   (await api.get(`/categories/${id}/recipes`)).data;

// export const createCategory = async (category) => (await api.post("/categories", category)).data;
// export const updateCategory = async (id, category) => await api.put(`/categories/${id}`, category);
// export const deleteCategory = async (id) => await api.delete(`/categories/${id}`);
// import axios from "axios";

// const API = "http://localhost:5091/api/categories";

// // Get all categories (public)
// export const getAllCategories = async () => {
//   const res = await axios.get(API);
//   return res.data;
// };

// // Get recipes by category (public)
// export const getRecipesByCategory = async (id) => {
//   const res = await axios.get(`${API}/${id}/recipes`);
//   return res.data;
// };

// // Create a new category (Admin)
// export const createCategory = async (data) => {
//   const token = localStorage.getItem("token"); // get token from storage
//   const res = await axios.post(API, data, {
//     headers: { Authorization: `Bearer ${token}` }
//   });
//   return res.data;
// };

// // Update a category (Admin)
// export const updateCategory = async (id, data) => {
//   const token = localStorage.getItem("token");
//   await axios.put(`${API}/${id}`, data, {
//     headers: { Authorization: `Bearer ${token}` }
//   });
// };

// // Delete a category (Admin)
// export const deleteCategory = async (id) => {
//   const token = localStorage.getItem("token");
//   await axios.delete(`${API}/${id}`, {
//     headers: { Authorization: `Bearer ${token}` }
//   });
// };
// src/API/apiCategories.js
// import axios from "axios";

// // Create a central Axios instance
// const axiosInstance = axios.create({
//   baseURL: "http://localhost:5091/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Add a request interceptor to include the JWT token automatically
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token"); // get token from storage
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ----------------- API functions -----------------

// // Get all categories (public)
// export const getAllCategories = async () => {
//   const res = await axiosInstance.get("/categories");
//   return res.data;
// };

// // Get recipes by category (public)
// export const getRecipesByCategory = async (id) => {
//   const res = await axiosInstance.get(`/categories/${id}/recipes`);
//   return res.data;
// };

// // Create a new category (Admin)
// export const createCategory = async (data) => {
//   const res = await axiosInstance.post("/categories", data);
//   return res.data;
// };

// // Update a category (Admin)
// export const updateCategory = async (id, data) => {
//   await axiosInstance.put(`/categories/${id}`, data);
// };

// // Delete a category (Admin)
// export const deleteCategory = async (id) => {
//   await axiosInstance.delete(`/categories/${id}`);
// };
import api from "./api";

// Public APIs
export const getAllCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};

export const getRecipesByCategory = async (id) => {
  const res = await api.get(`/categories/${id}/recipes`);
  return res.data;
};

// Admin APIs (requires JWT)
const getAuthHeader = () => {
  const token = localStorage.getItem("token"); // adjust if your token key is different
  return { Authorization: `Bearer ${token}` };
};

export const createCategory = async (data) => {
  const res = await api.post("/categories", data, { headers: getAuthHeader() });
  return res.data;
};

export const updateCategory = async (id, data) => {
  await api.put(`/categories/${id}`, data, { headers: getAuthHeader() });
};

export const deleteCategory = async (id) => {
  await api.delete(`/categories/${id}`, { headers: getAuthHeader() });
};

