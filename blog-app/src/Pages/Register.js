import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../API/apiAuth"; // named import
import "../Components/AuthForm.css"; // CSS file for styling

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(fullName, email, password, role);
      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error(err);

      // Extract meaningful backend errors
      let message = "Registration failed";
      if (err.response && err.response.data) {
        if (Array.isArray(err.response.data)) {
          message = err.response.data.map(e => e.description).join("\n");
        } else if (typeof err.response.data === "string") {
          message = err.response.data;
        } else if (err.response.data.errors) {
          message = Object.values(err.response.data.errors)
                          .flat()
                          .map(e => e.description || e)
                          .join("\n");
        }
      }
      alert(message);
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Register</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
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
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;



