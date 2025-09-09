import React, { useState, useEffect } from "react";
import { Table, Button, Form, InputGroup, Pagination, Dropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Events = () => {
  const navigate = useNavigate();

  // Default events (jo aapke code me the)
  const defaultEvents = [
    {
      id: 1,
      name: "Summer Music Festival",
      date: "Jul 15, 2025",
      category: "Theatre",
      location: "Central Park",
      ticketsSold: "1,234",
      totalTickets: "2000",
      status: "Active",
    },
    {
      id: 2,
      name: "Tech Concert",
      date: "Aug 20, 2025",
      category: "Concerts",
      location: "Convention Center",
      ticketsSold: "687",
      totalTickets: "1000",
      status: "Draft",
    },
    {
      id: 3,
      name: "Championship Finals",
      date: "Sep 5, 2025",
      category: "Cinema",
      location: "KindPlexx",
      ticketsSold: "2500",
      totalTickets: "5000",
      status: "Active",
    },
  ];

  const [events, setEvents] = useState([]);

  // Load default + stored events
  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents([...defaultEvents, ...storedEvents]); // ✅ default + new events dono
  }, []);

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Manage Events</h4>

      {/* Top Controls */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <InputGroup style={{ maxWidth: "300px" }}>
          <Form.Control placeholder="Search events..." />
        </InputGroup>

        <div className="d-flex gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="light">All Categories</Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>All</Dropdown.Item>
              <Dropdown.Item>Theatre</Dropdown.Item>
              <Dropdown.Item>Concerts</Dropdown.Item>
              <Dropdown.Item>Cinema</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown>
            <Dropdown.Toggle variant="light">Status</Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>All</Dropdown.Item>
              <Dropdown.Item>Active</Dropdown.Item>
              <Dropdown.Item>Draft</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          {/* Navigate to Add Event Page */}
          <Button variant="primary" onClick={() => navigate("/addnewevent")}>
            + Add New Event
          </Button>
        </div>
      </div>

      {/* Events Table */}
      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>Event</th>
            <th>Date</th>
            <th>Category</th>
            <th>Location</th>
            <th>Tickets Sold</th>
            <th>Status</th>
            <th style={{ width: "120px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={index}>
              <td>{event.name}</td>
              <td>{event.date}</td>
              <td>{event.category}</td>
              <td>{event.location}</td>
              <td>
                {event.ticketsSold}/{event.totalTickets}
              </td>
              <td>
                <span
                  className={`badge ${
                    event.status === "Active" ? "bg-success" : "bg-secondary"
                  }`}
                >
                  {event.status}
                </span>
              </td>
              <td>
                <Button size="sm" variant="outline-secondary" className="me-1">
                  <i className="bi bi-pencil"></i>
                </Button>
                <Button size="sm" variant="outline-danger">
                  <i className="bi bi-trash"></i>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center">
        <small>Showing {events.length} events</small>
        <Pagination>
          <Pagination.Prev />
          <Pagination.Item active>1</Pagination.Item>
          <Pagination.Item>2</Pagination.Item>
          <Pagination.Item>3</Pagination.Item>
          <Pagination.Next />
        </Pagination>
      </div>
    </div>
  );
};

export default Events;
