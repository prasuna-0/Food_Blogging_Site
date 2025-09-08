import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginApi } from "../API/apiAuth"; // API call
import { useAuth } from "../Context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login: loginContext } = useAuth(); // context login function

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginApi(email, password); // API call
      const userData = response.data.user;
      const jwtToken = response.data.token;

      loginContext(userData, jwtToken); // save user & token in context
      alert("Login successful!");

      // Redirect based on role
      if (userData.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;


