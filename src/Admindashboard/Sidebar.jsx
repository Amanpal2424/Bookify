import React from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaTicketAlt, FaUndo, FaCalendarAlt } from "react-icons/fa"; 
import "bootstrap/dist/css/bootstrap.min.css";

const Sidebar = () => {
  return (
    <div 
      className="d-flex flex-column flex-shrink-0 p-3 text-white" 
      style={{ width: "260px", height: "100vh", background: "linear-gradient(180deg, #1e1e2f, #2a2a40)" }}
    >
      {/* Sidebar header */}
      <div className="text-center mb-4">
        <h4 className="fw-bold">Admin Dashboard</h4>
        <hr className="border-light" />
      </div>

      {/* Navigation items */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link 
            to="/usermanagement" 
            className="nav-link d-flex align-items-center text-white px-3 py-2 rounded"
            style={{ transition: "background 0.3s" }}
          >
            <FaUsers className="me-3 fs-5" /> 
            <span>User Management</span>
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link 
            to="/ticketsmanagement" 
            className="nav-link d-flex align-items-center text-white px-3 py-2 rounded"
            style={{ transition: "background 0.3s" }}
          >
            <FaTicketAlt className="me-3 fs-5" /> 
            <span>Tickets Management</span>
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link 
            to="/eventsmanagement" 
            className="nav-link d-flex align-items-center text-white px-3 py-2 rounded"
            style={{ transition: "background 0.3s" }}
          >
            <FaCalendarAlt className="me-3 fs-5" /> 
            <span>Events Management</span>
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link 
            to="/refund" 
            className="nav-link d-flex align-items-center text-white px-3 py-2 rounded"
            style={{ transition: "background 0.3s" }}
          >
            <FaUndo className="me-3 fs-5" /> 
            <span>Refund Requests</span>
          </Link>
        </li>
      </ul>

      <hr className="border-light mt-auto" />

      {/* Footer */}
      <div className="text-center small">
        © 2025 Admin Panel
      </div>
    </div>
  );
};

export default Sidebar;
