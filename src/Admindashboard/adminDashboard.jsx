import React from "react";
// import Image from '../assets/bg.2.jpg';
// import { useNavigate } from "react-router-dom";
import Sidebar from "./sidebar";


const Welcome = () => {
  const cardStyle = {
    flex: "1",
    margin: "10px",
    padding: "20px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  const buttonStyle = {
    padding: "12px 20px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    margin: "8px",
    boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
  
   
  };

  const mainContentStyle = {
    flex: 1,
    padding: "30px",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  };

  const statContainerStyle = {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: "20px",
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={mainContentStyle}>
        <h1 style={{ fontSize: "36px", color: "#333", marginBottom: "10px" }}>
          Welcome back, Admin!
        </h1>
        <p style={{ fontSize: "18px", color: "#666" }}>
          Your control center is ready — manage users, monitor activity, and keep Bookify running smoothly.
        </p>

        {/* Quick Stats */}
        <div style={statContainerStyle}>
          <div style={cardStyle}>
            <h2>Total Users</h2>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>1,248</p>
          </div>
          <div style={cardStyle}>
            <h2>New Signups Today</h2>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>36</p>
          </div>
          <div style={cardStyle}>
            <h2>Pending Tickets</h2>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>4</p>
          </div>
        </div>

        {/* Action Buttons
        <div style={{ marginTop: "30px" }}>
          <button style={buttonStyle}>Manage Users</button>
          <button style={{ ...buttonStyle, backgroundColor: "#2196F3" }}>
            View Reports
          </button>
          <button style={{ ...buttonStyle, backgroundColor: "#FF9800" }}>
            Create Announcement
          </button>
        </div> */}

        {/* Motivational Quote */}
        <p style={{ marginTop: "40px", fontStyle: "italic", color: "#444" }}>
          "Great management turns good teams into great ones."
        </p>

        {/* Alerts */}
        <div style={{ marginTop: "20px", background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Announcements</h3>
          <ul style={{ margin: "0", padding: "0 20px", color: "#555" }}>
            <li>System update scheduled for 2 AM tonight.</li>
            <li>New security patch applied successfully.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Welcome;