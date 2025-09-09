import React from "react";
import { useNavigate } from "react-router-dom";

const LearnMore = () => {
  const navigate = useNavigate();

  const handleExploreEvents = () => {
    navigate("/events");
  };

  return (
    <div className="container py-5">
      {/* Section 1: Hero */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-4">Discover Bookify</h1>
        <p className="lead text-muted">
          Your ultimate destination to explore, book, and experience world-class events with ease.
        </p>
      </div>

      {/* Section 2: About */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img 
            src="https://d32qys9a6wm9no.cloudfront.net/images/cinemas/largeimage1/e4/e243a45ed6363ae8e72ed8be0fe9643c_original.jpg?t=1709026796" 
            alt="About Bookify" 
            className="img-fluid rounded shadow" 
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">What is Bookify?</h2>
          <p className="text-muted">
            Bookify is a next-generation event booking platform that connects you with 
            live concerts, sports, workshops, and exclusive experiences. 
            With real-time availability, secure payments, and personalized recommendations, 
            we make attending events seamless and unforgettable.
          </p>
        </div>
      </div>

      {/* Section 3: Features */}
      <div className="mb-5">
        <h2 className="fw-bold text-center mb-4">Key Features</h2>
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <h4 className="fw-bold">Instant Booking</h4>
              <p className="text-muted">
                Reserve your seat at top events with just a few clicks — no waiting, no hassle.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <h4 className="fw-bold">Personalized Picks</h4>
              <p className="text-muted">
                Get recommendations tailored to your interests, location, and past bookings.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <h4 className="fw-bold">Secure Payments</h4>
              <p className="text-muted">
                Enjoy safe and encrypted transactions with multiple payment options.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Why Choose Us */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-3">Why Choose Bookify?</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
          We believe that attending events should be as exciting as the event itself. 
          That’s why Bookify is built for speed, reliability, and simplicity — 
          ensuring you never miss out on life’s best experiences.
        </p>
      </div>

      {/* Section 5: CTA */}
      <div className="text-center">
        <button 
          className="btn btn-primary btn-lg px-5 py-3 shadow" 
          onClick={handleExploreEvents}
        >
          Explore Events
        </button>
      </div>
    </div>
  );
};

export default LearnMore;
