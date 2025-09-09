import React from "react";
import { useNavigate } from "react-router-dom";

const LogoutPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      // Clear any stored session data if needed
      localStorage.removeItem("token"); // optional
      sessionStorage.clear(); // optional

      // Navigate to home page
      navigate("/");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow text-center p-5">
            <h1 className="h3 mb-4">Logout</h1>
            <p className="text-muted mb-4">
              You are about to log out from your account. Are you sure you want to continue?
            </p>
            <div className="d-flex justify-content-center gap-3">
              <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutPage;
