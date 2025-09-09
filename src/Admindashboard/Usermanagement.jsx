import React, { useState, useEffect } from "react";
import axios from "axios";

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [users, setUsers] = useState([]);

  // Fetch users from backend
  useEffect(() => {
    axios.get("http://localhost:5001/api/users", { withCredentials: true })
      .then(res => {
        setUsers(res.data);
      })
      .catch(err => {
        console.error("Error fetching users:", err);
      });
  }, []);

  // Delete user
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

  axios.delete(`http://localhost:5001/api/users/${id}`, { withCredentials: true })
      .then(() => {
        setUsers(prevUsers => prevUsers.filter(user => user._id !== id));
      })
      .catch(err => {
        console.error("Error deleting user:", err);
      });
  };

  // Auto slide change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Slide images (unchanged)
  const slides = [ /* your slides array stays same */ ];

  return (
    <div className="container-fluid p-4">
      {/* ... existing slider and header code ... */}

      {/* User Accounts Section */}
      <div className="card">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">User Accounts</h5>
          <div>
            <button className="btn btn-outline-secondary me-2">
              <i className="fas fa-filter me-1"></i> Filter
            </button>
            <button className="btn btn-primary">
              <i className="fas fa-plus me-1"></i> Add User
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
  {users.length > 0 ? users.map(user => (
    <tr key={user._id}>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>
        <span className="badge bg-info">{user.role}</span>
      </td>
      <td>
        {/* Delete button on the LEFT */}
        <button 
          className="btn btn-sm btn-outline-danger me-1"
        onClick={() => handleDelete(user.user_id)}

        >
          <i className="fas fa-trash"></i>
        </button>

        {/* Edit button on the RIGHT */}
        <button className="btn btn-sm btn-outline-primary">
          <i className="fas fa-edit"></i>
        </button>
      </td>
    </tr>
  )) : (
    <tr>
      <td colSpan="4" className="text-center p-3">No users found</td>
    </tr>
  )}
</tbody>

            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-5 pt-3 border-top">
        <p className="text-center text-muted">
          © 2022 Ticket Booking System. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default UserManagement;
