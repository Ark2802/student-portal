import React, { useContext } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, username } = useContext(StudentContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isRootDashboard = location.pathname === "/dashboard";

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Student Portal Dashboard</h2>
      </div>

      <nav className="dashboard-nav">
        <Link to="/dashboard/profile" className="nav-link">
          Profile
        </Link>
        <Link to="/dashboard/students" className="nav-link">
          Students
        </Link>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </nav>

      <div className="dashboard-content">
        {isRootDashboard && (
          <div className="welcome-message">
            <h3>Welcome back, {username}!</h3>
            <p>
              Use the navigation above to access your profile or view the
              students list.
            </p>
          </div>
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
