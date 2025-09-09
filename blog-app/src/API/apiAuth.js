import api from "./api"; 

export const register = async (fullName, email, password, role = "User") => {
  return await api.post("/account/register", {
    fullName,  
    email,
    password,
    role
  });
};


export const login = async (email, password) => {
  return await api.post("/account/login", { email, password });
};
export const logout = async () => {
  return await api.post("/account/logout");
};

export default { login, logout, register };