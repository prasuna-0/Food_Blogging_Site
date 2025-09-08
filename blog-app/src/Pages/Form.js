import React from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {
    const navigate = useNavigate();
  return (
    <div>
      
      <hr></hr>
      <h5 style={{ textAlign: "center" }}>Join Us Now!</h5>
      <form
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
          padding: "20px",
        }}
      >
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            id="exampleInputEmail1"
            placeholder="Your Name"
            style={{
              width: "200px",
              border: "2px solid #D8BFD8",
              backgroundColor: " #F5E6FF",
              borderRadius: " 8px",
            }}
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            id="exampleInputEmail1"
            placeholder="Your Email"
            style={{
              width: "200px",
              border: "2px solid #D8BFD8",
              backgroundColor: " #F5E6FF",
              borderRadius: " 8px",
            }}
            aria-describedby="emailHelp"
          />
        </div>
        <button
        onClick={() => navigate("/register")}
          type="submit"
          class="btn btn-danger "
          style={{ marginBottom: "19px" }}
        >
          Join
        </button>
      </form>
    </div>
  );
}
