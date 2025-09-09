import React from 'react'

const About = () => {
  return (
    <div className="container-fluid px-0">
      
      {/* Hero Section (Updated) */}
      <div 
        className="text-white text-center d-flex align-items-center justify-content-center" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
          position: "relative"
        }}
      >
        {/* Dark overlay */}
        <div 
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%", height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1
          }}
        ></div>

        {/* Content */}
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <h1 
            className="display-3 fw-bold mb-4" 
            style={{
              textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
              background: "linear-gradient(to right, #00c6ff, #0072ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Making Event Ticket Booking Smarter & Easier
          </h1>
          <p 
            className="lead mx-auto" 
            style={{ maxWidth: "700px", textShadow: "1px 1px 8px rgba(0,0,0,0.7)" }}
          >
            Discover, book, and experience events like never before — from concerts to sports, theaters to conferences.
          </p>
        </div>
      </div>

      {/* Rest of the page stays SAME */}
      {/* Mission Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="fw-bold mb-3">Our Mission</h2>
            <p className="lead">
              Our goal is simple — to make event ticketing seamless, secure, and accessible to everyone.
              No more long queues or last-minute chaos. Book your favorite events anytime, anywhere,
              and focus only on enjoying the show.
            </p>
          </div>
          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1495020689067-958852a7765e"
              alt="Mission"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Why Choose Us?</h2>
          <div className="row text-center">
            
            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">
                <div className="card-body">
                  <img 
                    src="https://img.icons8.com/ios-filled/64/007bff/rocket.png"
                    alt="Fast"
                    className="mb-3"
                  />
                  <h5 className="fw-bold">Fast & Secure</h5>
                  <p>Lightning-fast ticket reservations with 100% secure payment options.</p>
                </div>
              </div>
            </div>
            
           <div className="col-md-3 mb-4">
  <div className="card shadow h-100">
    <div className="card-body text-center">
      <div 
        className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
        style={{ width: "80px", height: "80px", overflow: "hidden" }}
      >
        <img 
          src="https://img.freepik.com/premium-vector/stadium-seats-icon-vector-image-can-be-used-rugby_120816-195311.jpg"
          alt="Seats"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <h5 className="fw-bold">Real-Time Seats</h5>
      <p>Choose exactly where you want to sit with interactive seat maps.</p>
    </div>
  </div>
</div>

<div className="col-md-3 mb-4">
  <div className="card shadow h-100">
    <div className="card-body text-center">
      <div 
        className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
        style={{ width: "80px", height: "80px", overflow: "hidden" }}
      >
        <img 
          src="https://cdn-icons-png.freepik.com/512/9151/9151174.png"
          alt="Events"
          style={{ width: "60%", height: "60%", objectFit: "contain" }}
        />
      </div>
      <h5 className="fw-bold">Event Discovery</h5>
      <p>Find concerts, sports matches, and shows happening around you.</p>
    </div>
  </div>
</div>


            <div className="col-md-3 mb-4">
              <div className="card shadow h-100">
                <div className="card-body">
                  <img 
                    src="https://img.icons8.com/ios-filled/64/17a2b8/headset.png"
                    alt="Support"
                    className="mb-3"
                  />
                  <h5 className="fw-bold">24/7 Support</h5>
                  <p>We’re here to help you at every step of your booking journey.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 order-2 order-md-1 text-center">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692"
              alt="Team"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6 order-1 order-md-2 mb-4 mb-md-0">
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p className="lead">
              Founded in 2025 by a group of tech enthusiasts, our platform was built to
              eliminate the traditional ticket booking hassles. Today, we proudly serve
              thousands of users and partner with leading event organizers to bring the best
              experiences right to your fingertips.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-dark text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Join Us On This Journey!</h2>
          <p className="lead mb-4">
            Ready to explore upcoming events and book your tickets instantly?
          </p>
          <a href="/events" className="btn btn-primary btn-lg px-4 rounded-pill">
            Explore Events
          </a>
        </div>
      </div>

    </div>
  );
}

export default About
