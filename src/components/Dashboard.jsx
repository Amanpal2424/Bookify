import React from "react";
import Image from '../assets/bg.2.jpg';
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const Navigate = useNavigate();

  const handleSearch = () => {
    Navigate("/searchticket");
  };

  const handlelearn = () => {
    Navigate("/learnmore");
  };

  const handleClick = () => {
    Navigate("/events");
  }
  const sectionStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${Image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "white",
    padding: "120px 0"
  };

  return (
    <div className="welcome-container">
      {/* Hero Section */}
      <section style={sectionStyle} className="text-center">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Welcome to Bookify</h1>
          <p className="lead mb-4">
            Your one-stop platform to explore, book, and manage your favorite events effortlessly.
          </p>
          {/* <button className="btn btn-primary btn-lg px-5 rounded-pill fw-semibold">Get Started</button> */}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="my-5">
        <div className="container text-center">
          <div className="position-relative rounded-3 overflow-hidden shadow" style={{aspectRatio: "3/1"}}>
            <img 
              src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
              alt="Special offer - limited time discounts"
              className="w-100 h-100 object-fit-cover"
            />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-start p-5 text-white" 
                 style={{background: "linear-gradient(to right, rgba(0,0,0,0.7) 40%, transparent)"}}>
              <h2 className="fw-bold">Summer Event Special</h2>
              <p className="fs-5 mb-3">Get 20% off on all events booked this week</p>
              <button className="btn btn-outline-light" onClick={handleClick}>View Events</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-1 fw-bold">Featured Events</h2>
          <p className="text-center text-muted mb-5">Explore the latest events</p>
          
          <div className="row">
            {/* Event 1 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow-sm border-0 overflow-hidden">
                <div className="position-relative overflow-hidden">
                  <img 
                    src="https://media.istockphoto.com/id/1806011581/photo/overjoyed-happy-young-people-dancing-jumping-and-singing-during-concert-of-favorite-group.jpg?s=612x612&w=0&k=20&c=cMFdhX403-yKneupEN-VWSfFdy6UWf1H0zqo6QBChP4=" 
                    className="card-img-top" 
                    alt="Last Music Event"
                    style={{height: "200px", objectFit: "cover"}}
                  />
                  <div className="position-absolute top-0 end-0 bg-dark text-white m-3 px-2 py-1 rounded small">
                    15/08/2023
                  </div>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Last Music Event</h5>
                  <p className="card-text text-muted">
                    <i className="fas fa-clock me-2"></i>7:00 PM
                  </p>
                  <div className="d-grid">
                    <button className="btn btn-primary rounded" onClick={handleSearch}>Book Now</button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Event 2 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow-sm border-0 overflow-hidden">
                <div className="position-relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1543536448-d209d2d13a1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                    className="card-img-top" 
                    alt="Drama Play"
                    style={{height: "200px", objectFit: "cover"}}
                  />
                  <div className="position-absolute top-0 end-0 bg-dark text-white m-3 px-2 py-1 rounded small">
                    20/08/2023
                  </div>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Drama Play</h5>
                  <p className="card-text text-muted">
                    <i className="fas fa-clock me-2"></i>6:30 PM
                  </p>
                  <div className="d-grid">
                    <button className="btn btn-primary rounded"onClick={handleSearch}>Book Now</button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Event 3 */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow-sm border-0 overflow-hidden">
                <div className="position-relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                    className="card-img-top" 
                    alt="Maria Prentice"
                    style={{height: "200px", objectFit: "cover"}}
                  />
                  <div className="position-absolute top-0 end-0 bg-dark text-white m-3 px-2 py-1 rounded small">
                    25/08/2023
                  </div>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Maria Prentice</h5>
                  <p className="card-text text-muted">
                    <i className="fas fa-clock me-2"></i>8:00 PM
                  </p>
                  <div className="d-grid">
                    <button className="btn btn-primary rounded"onClick={handleSearch}>Book Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Call to Action */}
      <section className="py-5 text-center bg-light">
        <div className="container">
          <h2 className="mb-3 fw-bold">Ready to Explore Events?</h2>
          <p className="lead mb-4 text-muted">Join thousands of users who are already enjoying seamless event booking</p>
          {/* <button className="btn btn-primary btn-lg me-3 px-4">Sign Up Now</button> */}
          <button className="btn btn-outline-primary btn-lg px-4" onClick={handlelearn}>Learn More</button>
        </div>
      </section>
    </div>
  );
};

export default Welcome;