import React from "react";
import "../styles/Profile.css";

const Profile = () => {
  const username = localStorage.getItem("username");
  const firstLetter = username ? username.charAt(0).toUpperCase() : "U";

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">{firstLetter}</div>
        <h3>User Profile</h3>
      </div>

      <div className="profile-info">
        <div className="info-card">
          <div className="info-label">Username</div>
          <div className="info-value">{username}</div>
        </div>

        <div className="info-card">
          <div className="info-label">Role</div>
          <div className="info-value">Student</div>
        </div>

        <div className="info-card">
          <div className="info-label">Status</div>
          <div className="info-value status-active">Active</div>
        </div>

        <div className="info-card">
          <div className="info-label">Member Since</div>
          <div className="info-value">August 2025</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
