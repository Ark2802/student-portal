import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "../styles/Login.css";

const Login = () => {
  const { login } = useContext(StudentContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const username = e.target[0].value;
    if (username.trim()) {
      login(username);
      navigate("/dashboard");
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h3>Login</h3>
        <div className="form-group">
          <input
            type="text"
            className="form-input"
            placeholder="Enter your username"
            required
          />
        </div>
        <button type="submit" className="submit-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
