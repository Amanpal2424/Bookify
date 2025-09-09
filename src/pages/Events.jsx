import React from "react";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    alert("Please log in to book tickets.");
    navigate("/login");
  };

  const cardStyle = {
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.03) translateY(-5px)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1) translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
  };

  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Upcoming Events</h2>
        <p className="text-muted">
          Book tickets for concerts, sports, and shows happening near you.
        </p>
      </div>

      {/* Events Grid */}
      <div className="row">
        {[
          {
            title: "Arijit Singh Live",
            date: "Sep 25, 2025 • New Delhi",
            desc: "Experience a magical night of soulful music.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQszf90Tf3bm4pJoGKPu6ycd-m4O6A0ZYT8EA&s",
          },
          {
            title: "IPL 2025 Finals",
            date: "Oct 10, 2025 • Mumbai",
            desc: "Don't miss the cricket showdown of the year.",
            img: "https://i0.wp.com/theunstumbled.com/wp-content/uploads/2025/06/IPL-Final-2025.jpg?fit=1200%2C628&ssl=1",
          },
          {
            title: "Comedy Nights with Kapil",
            date: "Nov 1, 2025 • Bangalore",
            desc: "Laugh your heart out with India's top comedians.",
            img: "https://res.cloudinary.com/simpleview/image/upload/v1645649075/clients/fairfax-redesign/Events_Capital_One_Hall_943397d7-a016-412c-8c28-3f722f2a26ea.png",
          },
        ].map((event, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div
              className="card h-100 shadow"
              style={cardStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img src={event.img} className="card-img-top" alt={event.title} />
              <div className="card-body">
                <h5 className="card-title">{event.title}</h5>
                <p className="card-text text-muted">{event.date}</p>
                <p className="card-text">{event.desc}</p>
                <button
                  className="btn btn-primary w-100"
                  onClick={handleLogin}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
