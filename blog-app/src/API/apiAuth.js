import api from "./api"; // your axios instance

export const register = async (fullName, email, password, role = "User") => {
  return await api.post("/account/register", {
    fullName,  // must match DTO property names
    email,
    password,
    role
  });
};

// export const login = async (email, password) => {
//   return await api.post("/account/login", { email, password });
// };
export const login = async (email, password) => {
  return await api.post("/account/login", { email, password });
};
export const logout = async () => {
  return await api.post("/account/logout");
};

export default { login, logout, register };