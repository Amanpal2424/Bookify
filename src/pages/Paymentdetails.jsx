import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TicketBookingPage() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [ticketdata, setTicketdata] = useState(
    JSON.parse(localStorage.getItem("ticketdata")) || []
  );
  const [user, setUser] = useState(null); // <-- store user info here

  useEffect(() => {
    // Load ticket data from localStorage
    const storedTicketData = JSON.parse(localStorage.getItem("ticketdata")) || [];
    setTicketdata(storedTicketData);

    // Load user info
    const storedUser = JSON.parse(localStorage.getItem("us"));
    setUser(storedUser);

    if (storedUser && storedUser.user_id) {
      axios
        .get(`http://localhost:5001/tickets/${storedUser.user_id}`)
        .then((res) => {
          console.log(res.data);
          setData(res.data);
        })
        .catch((err) => console.error(err));
    }
  }, []);

  const handleClick = () => {
    navigate("/about");
  };

  return (
    <div className="container my-5">
      {/* Available Tickets Section */}
      <h3 className="mb-3">Available Tickets</h3>
      <p>Browse and select tickets for booking</p>

      <div className="d-flex mb-4">
        <button className="btn btn-outline-dark me-2" onClick={handleClick}>
          View Details
        </button>
      </div>

      {/* Static Sample Tickets */}
      <div className="row mb-5">
        {/* Example card 1 */}
        <div className="col-md-4 mb-3">
          <div className="card">
            <img
              src="https://picsum.photos/id/1015/400/250"
              className="card-img-top"
              alt="rock"
            />
            <div className="card-body">
              <h5 className="card-title">Rock Concert</h5>
              <p className="card-text">Price: $30</p>
            </div>
          </div>
        </div>
        {/* Example card 2 */}
        <div className="col-md-4 mb-3">
          <div className="card">
            <img
              src="https://picsum.photos/id/1011/400/250"
              className="card-img-top"
              alt="football"
            />
            <div className="card-body">
              <h5 className="card-title">Football Match</h5>
              <p className="card-text">Price: $20</p>
            </div>
          </div>
        </div>
        {/* Example card 3 */}
        <div className="col-md-4 mb-3">
          <div className="card">
            <img
              src="https://picsum.photos/id/1019/400/250"
              className="card-img-top"
              alt="movie"
            />
            <div className="card-body">
              <h5 className="card-title">Blockbuster Movie</h5>
              <p className="card-text">Price: $15</p>
            </div>
          </div>
        </div>
      </div>

      {/* User Section */}
      <div className="d-flex justify-content-between align-items-center border p-3 rounded mb-5">
        <div className="d-flex align-items-center">
          <img
            src="https://img.icons8.com/ios-filled/50/user.png"
            alt="user"
            className="me-3"
          />
          <div>
            <h6>{user?.name || "Guest"}</h6>
            <p className="mb-0">Thank you for booking tickets!</p>
          </div>
        </div>
      </div>

      {/* Booking Summary Section */}
      <h4 className="mb-3">Booking Summary</h4>
      <p>Review your booking details</p>

      <div className="row text-center mb-5">
        <div className="col-md-4">
          <h6>Event</h6>
          <p>Rock Orientation</p>
        </div>
        <div className="col-md-4">
          <h6>Total Price</h6>
          <p>$30</p>
        </div>
        <div className="col-md-4">
          <h6>Date & Time</h6>
          <p>25/12/19 - 08:30 PM</p>
        </div>
      </div>

      {/* Ticket QR Section (Dynamic) */}
      {data &&
        data.map((d, index) => (
          <div
            key={d.id || index}
            className="card shadow-lg border-0 rounded-4 mx-auto my-5"
            style={{ maxWidth: "450px", overflow: "hidden" }}
          >
            {/* Gradient Header */}
            <div
              className="card-header text-white text-center fs-4 fw-bold"
              style={{ background: "linear-gradient(90deg, #0d6efd, #6610f2)" }}
            >
              Orientation Ticket
            </div>

            {/* Booked By Section */}
            <div className="row mb-3 text-center mt-3">
              <div className="col">
                <span className="fw-semibold">Booked By:</span> <br />
                <span className="text-success fw-bold">
                  {user?.name || "Guest"}
                </span>
              </div>
            </div>

            {/* Ticket Body */}
            <div className="card-body bg-light p-4">
              <div className="row mb-3 text-center">
                <div className="col">
                  <span className="fw-semibold">Event:</span> <br />
                  <span className="text-primary fw-bold">
                    {d.event || "Cricket"}
                  </span>
                </div>
                <div className="col">
                  <span className="fw-semibold">Date:</span> <br />
                  <span className="badge bg-secondary fs-6">
                    {d.date || "12/03/2023"}
                  </span>
                </div>
                <div className="col">
                  <span className="fw-semibold">Time:</span> <br />
                  <span className="badge bg-success fs-6">
                    {d.time || "10:00 AM"}
                  </span>
                </div>
              </div>

              <hr />

              <div className="row text-center">
                <div className="col">
                  <span className="fw-semibold">Price:</span> <br />
                  <span className="fs-5 fw-bold text-danger">
                    ₹{d.price || 120}
                  </span>
                </div>
                <div className="col">
                  <span className="fw-semibold">Tickets:</span> <br />
                  <span className="fs-5 fw-bold text-dark">
                    {Array.isArray(d.seat_no) ? d.seat_no.length : 1}
                  </span>
                </div>
                <div className="col">
                  <span className="fw-semibold">Seat:</span> <br />
                  <span className="fs-5 fw-bold text-success">{d.seat_no}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}
