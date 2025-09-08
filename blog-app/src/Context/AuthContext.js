import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../API/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

 const login = (userData, jwtToken) => {
  setUser(userData);
  setToken(jwtToken);

  api.defaults.headers.common["Authorization"] = `Bearer ${jwtToken}`;
};

 const logout = () => {
  setUser(null);
  setToken(null);
  localStorage.clear();

  // Remove axios default header
  delete api.defaults.headers.common["Authorization"];
};

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

