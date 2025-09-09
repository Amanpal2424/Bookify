import React from "react";
import { Table, Button, Form } from "react-bootstrap";

const Tickets = () => {
  const ticketData = [
    {
      id: 1,
      user: "John Doe",
      event: "Summer Music Festival",
      date: "Jul 10, 2025",
      seat: "A-12",
      status: "Paid",
    },
    {
      id: 2,
      user: "Jane Smith",
      event: "Tech Concert 2025",
      date: "Aug 18, 2025",
      seat: "B-07",
      status: "Pending",
    },
    {
      id: 3,
      user: "Michael Brown",
      event: "Championship Finals",
      date: "Sep 01, 2025",
      seat: "C-21",
      status: "Paid",
    },
  ];

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Booked Tickets</h3>
        <Form.Control
          type="text"
          placeholder="Search tickets..."
          style={{ width: "250px" }}
        />
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>User</th>
            <th>Event</th>
            <th>Date</th>
            <th>Seat</th>
            <th>Payment Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ticketData.map((ticket, index) => (
            <tr key={ticket.id}>
              <td>{index + 1}</td>
              <td>{ticket.user}</td>
              <td>{ticket.event}</td>
              <td>{ticket.date}</td>
              <td>{ticket.seat}</td>
              <td>
                <span
                  className={`badge ${
                    ticket.status === "Paid" ? "bg-success" : "bg-warning"
                  }`}
                >
                  {ticket.status}
                </span>
              </td>
              <td>
                <Button variant="info" size="sm" className="me-2">
                  View
                </Button>
                <Button variant="danger" size="sm">
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center">
        <span>Showing 1 to 3 of {ticketData.length} entries</span>
        <nav>
          <ul className="pagination mb-0">
            <li className="page-item disabled">
              <button className="page-link">Previous</button>
            </li>
            <li className="page-item active">
              <button className="page-link">1</button>
            </li>
            <li className="page-item">
              <button className="page-link">2</button>
            </li>
            <li className="page-item">
              <button className="page-link">Next</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Tickets;
