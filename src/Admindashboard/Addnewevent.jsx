import React, { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Addnewevent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    category: "",
    location: "",
    totalTickets: "",
    ticketsSold: 0,
    status: "Draft",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push(formData);
    localStorage.setItem("events", JSON.stringify(events));

    navigate("/events");
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <Card className="shadow-lg p-4" style={{ width: "100%", maxWidth: "500px", borderRadius: "15px" }}>
        <Card.Body>
          <h3 className="text-center mb-4 text-primary fw-bold">Add New Event</h3>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Event Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter event name"
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Date</Form.Label>
              <Form.Control type="date" name="date" onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                placeholder="e.g. Concerts"
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                placeholder="Enter location"
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Total Tickets</Form.Label>
              <Form.Control
                type="number"
                name="totalTickets"
                placeholder="Enter total tickets"
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Status</Form.Label>
              <Form.Select name="status" onChange={handleChange}>
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
              </Form.Select>
            </Form.Group>

            <div className="d-grid">
              <Button type="submit" variant="primary" size="lg" style={{ borderRadius: "10px" }}>
                Save Event
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Addnewevent;
