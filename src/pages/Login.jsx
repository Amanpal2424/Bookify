import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";


const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Email:", email);
  //   console.log("Password:", password);
    
    // Add your authentication logic here
    // For demo purposes, we'll just navigate to dashboard
    // navigate("/dashboard");
  // };

  axios.defaults.withCredentials = true;

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5001/login", {  email, password })
      .then((res) => {
        if(res.data.Status === "Success" ){
          localStorage.setItem("us",JSON.stringify(res.data.user));
          console.log(res.data.role);
          if(res.data.role === "admin"){
            navigate("/admindashboard");
          }else{
            navigate("/dashboard");
          }
        }
        
        
      
        
      })
      .catch(err => console.log(err));
  };


  const handleCreateAccount = () => {
    navigate("/register");
  };

  const handleDashbaord = () =>{
    // navigate("/dashboard");
  };

  return (
    <div>
      {/* Top Welcome Section */}
      <div className="text-center py-4 border-bottom">
        <h2 className="fw-bold">Welcome!</h2>
        <p className="text-muted">Find and book tickets for upcoming events</p>
      </div>

      {/* Login Section */}
      <div className="container my-5">
        <div className="row justify-content-center">
          {/* Left Column */}
          <div className="col-md-4">
            <h3 className="fw-bold">Login</h3>
            <p className="text-muted">Enter your credentials to access your account</p>
          </div>

          {/* Right Column */}
          <div className="col-md-4">
            <form onSubmit={handleSubmit}>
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
                <small className="text-muted">
                  We'll never share your email with anyone else.
                </small>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <a href="/forgot-password" className="small d-block mt-1">
                  Forgot your password?
                </a>
              </div>

              {/* Buttons row */}
              <div className="d-flex gap-2 mb-3">
                <button type="button" className="btn btn-outline-dark w-50">
                  Forgot Password
                </button>
                <button type="submit" className="btn btn-dark w-50" onClick={handleDashbaord}>
                  Login
                </button>
              </div>

              {/* Create Account */}
              <button 
                type="button" 
                className="btn btn-dark w-100"
                onClick={handleCreateAccount}
              >
                Create Account
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;