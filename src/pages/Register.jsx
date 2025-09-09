import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [l_id, setL_id] = useState();
  const navigate = useNavigate();

  const handleSubmit =async (e) => {
    e.preventDefault();
     const res = await axios.get("http://localhost:5001/api/users");
    const lastUser = res.data[res.data.length - 1];
    const newId = lastUser ? parseInt(lastUser.user_id) + 1 : 1;

    // 2. Update local state (optional if you just need it for UI)
    setL_id(newId);

    // 3. Use newId directly for registration
    await axios.post("http://localhost:5001/register", { 
      name, 
      email, 
      password, 
      user_id: newId 
    });

    alert("Created");
    navigate("/login");
  }
  const handleLoginRedirect = () => {
    navigate("/login");
  };

  // console.log("Name:", name);
  // console.log("Email:", email);
  // console.log("Password:", password);

  return (
    <div>
      {/* Top Welcome Section */}
      <div className="text-center py-4 border-bottom">
        <h2 className="fw-bold">Create Account</h2>
        <p className="text-muted">Join us to find and book tickets for upcoming events</p>
      </div>

      {/* Register Section */}
      <div className="container my-5">
        <div className="row justify-content-center">
          {/* Left Column */}
          <div className="col-md-4">
            <h3 className="fw-bold">Register</h3>
            <p className="text-muted">Fill in your details to create an account</p>
          </div>

          {/* Right Column */}
          <div className="col-md-4">
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Buttons row */}
              <div className="d-flex gap-2 mb-3">
                <button type="button" className="btn btn-outline-dark w-50">
                  Cancel
                </button>
                <button type="submit" className="btn btn-dark w-50">
                  Register
                </button>
              </div>

              {/* Already have an account */}
              <button 
                type="button" 
                className="btn btn-dark w-100"
                onClick={handleLoginRedirect}
              >
                Already have an account? Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
