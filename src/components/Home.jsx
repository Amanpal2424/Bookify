import React from "react";
import heroImage from '../assets/bg.image.webp';
import { useNavigate } from "react-router-dom";

const Hero = () => {
   const navigate = useNavigate();
   const handleSubmit=()=>{
    alert("Please log in to search events.");
    navigate("/login");
   };
  return (
    <>
      <section 
        className="d-flex justify-content-center align-items-center text-center"
        style={{
          height: "100vh",
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="bg-white bg-opacity-75 p-4 rounded">
          <h1 className="fw-bold mb-2">Welcome to event booking site</h1>
          <p className="mb-3">Book now — Enjoy tomorrow!</p>
      <button 
      className="btn btn-dark"
      onClick={() => navigate("/events")}
    >
      Search events
    </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Why Choose Bookify?</h2>
          <div className="row">
            <div className="col-md-4 text-center p-4">
              <div 
  className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
  style={{width: "80px", height: "80px", overflow: "hidden"}}
>
  <img 
    src="https://cdn-icons-png.flaticon.com/512/9156/9156007.png" 
    alt="Icon" 
    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
  />
</div>

              <h3 className="fw-semibold">Easy Booking</h3>
              <p className="text-muted">Quick and seamless event booking with just a few clicks.</p>
            </div>
            <div className="col-md-4 text-center p-4">
              <div 
  className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
  style={{width: "80px", height: "80px", overflow: "hidden"}}
>
  <img 
    src="https://cdn-icons-png.flaticon.com/512/1999/1999122.png" 
    alt="Icon" 
    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
  />
</div>
              <h3 className="fw-semibold">Digital Tickets</h3>
              <p className="text-muted">Receive instant digital tickets that you can access anytime.</p>
            </div>
            <div className="col-md-4 text-center p-4">
              <div 
  className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
  style={{width: "80px", height: "80px", overflow: "hidden"}}
>
  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8vGfs-T-0RKhkQsmCX8IZvrCeHgV_US75GA&s" 
    alt="Icon" 
    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
  />
</div>
              <h3 className="fw-semibold">Smart Reminders</h3>
              <p className="text-muted">Get timely notifications so you never miss an event again.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search for Tickets Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold mb-4">Search for Tickets</h2>
              <p className="lead mb-4">
                Find the best events happening around you. Concerts, sports, theater, and more - all in one place.
              </p>
              <div className="d-flex">
                <input 
                  type="text" 
                  className="form-control me-2" 
                  placeholder="Search events, artists, or venues..."
                />
                <button className="btn btn-primary" onClick={handleSubmit}>Search</button>
              </div>
            </div>
            <div className="col-md-6 text-center">
              <img 
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                alt="Event search" 
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* This project made by Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 order-md-2">
              <h2 className="fw-bold mb-4">This Project Made By</h2>
              <p className="lead mb-4">
                A dedicated team of developers passionate about creating the best event booking experience for you.
              </p>
              <div className="d-flex">
                <div className="me-4 text-center">
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                       style={{width: "60px", height: "60px"}}>
                    <span className="text-white fw-bold">AP</span>
                  </div>
                  <strong>Aman Pal</strong>
                </div>
                
              </div>
            </div>
            <div className="col-md-6 order-md-1 text-center">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                alt="Development team" 
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Customer Reviews</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-warning"></i>
                    ))}
                  </div>
                  <p className="card-text fst-italic text-muted">
                    "The easiest event booking platform I've ever used. Found great tickets for the concert in minutes!"
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0 text-center">
                  <strong>Divyansh Saxena</strong>
                  <p className="text-muted mb-0">Regular Customer</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-warning"></i>
                    ))}
                  </div>
                  <p className="card-text fst-italic text-muted">
                    "Excellent customer service! When I had an issue with my booking, they resolved it within hours."
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0 text-center">
                  <strong>Shakti Singh</strong>
                  <p className="text-muted mb-0">Event Enthusiast</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-warning"></i>
                    ))}
                  </div>
                  <p className="card-text fst-italic text-muted">
                    "The mobile experience is flawless. I can book tickets on the go without any hassle."
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0 text-center">
                  <strong>Arpit Pandey</strong>
                  <p className="text-muted mb-0">Tech Reviewer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">What Our Users Say</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic text-muted">
                    "Bookify made event planning so much easier! I can't imagine going back to the old way."
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0">
                  <strong>Arbish</strong>
                  <p className="text-muted mb-0">Event Organizer</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic text-muted">
                    "The interface is intuitive and the booking process is lightning fast. Highly recommend!"
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0">
                  <strong>Kanika</strong>
                  <p className="text-muted mb-0">Music Festival Attendee</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic text-muted">
                    "Managing multiple events has never been simpler. Bookify saves me hours every week."
                  </p>
                </div>
                <div className="card-footer bg-transparent border-top-0">
                  <strong>Pawan</strong>
                  <p className="text-muted mb-0">Corporate Event Planner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;