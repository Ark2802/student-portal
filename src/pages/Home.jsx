import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h3>Welcome to Student Portal</h3>
      <Link to="/login" className="login-button">
        Login
      </Link>
    </div>
  );
};

export default Home;
