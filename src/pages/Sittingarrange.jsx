

import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function App() {
  const navigate = useNavigate();

  const [selectedTheater, setSelectedTheater] = useState('Auditoriam');
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Theater layouts: Different rows and seats per row
  const seatLayouts = {
    Auditoriam: { rows: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], seatsPerRow: 80 },
    AI_lab: { rows: ['A', 'B', 'C', 'D', 'E'], seatsPerRow: 5 },
    ABRoom: { rows: ['A', 'B', 'C'], seatsPerRow: 6 },
    Canteen: { rows: ['A', 'B'], seatsPerRow: 4 }
  };

  const theaters = Object.keys(seatLayouts);
  const dates = ['Today', 'Tomorrow', 'Wed, 12 Mar', 'Thu, 13 Mar', 'Fri, 14 Mar'];
  const showtimes = ['10:30 AM', '1:15 PM', '4:00 PM'];

  const toggleSeatSelection = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    return selectedSeats.length * 16; // $16 per seat
  };

  const handlePayment = () => {
    alert('Proceeding to payment...');
    let us = JSON.parse(localStorage.getItem("us"));
    alert(us.user_id);

    axios.post("http://localhost:5001/tickets/add", {
      name: us.name,
      seat_no: selectedSeats,
      ticket_no: Math.floor(Math.random() * 10000),
      date: selectedDate,
      price: 16 * selectedSeats.length,
      location: selectedTheater,
      event_name: "Inception",
      user_id: us.user_id
    })
    .then(res => {
      console.log("Ticket added response:", res.data);
    })
    .catch(err => {
      console.error("Error adding ticket:", err.response ? err.response.data : err);
    });

    alert("Ticket Booked Successfully");
    navigate("/paymentdetails");
  };

  const currentLayout = seatLayouts[selectedTheater];

  return (
    <div className="container-fluid px-0">
      {/* Movie Header */}
      <div className="bg-dark text-white py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="display-4 fw-bold">Inception - IMAX Orientation</h1>
              <div className="d-flex align-items-center mb-2 flex-wrap">
                <span className="badge bg-warning me-2 mb-1">Q2m 28min</span>
                <span className="badge bg-info me-2 mb-1">8:10</span>
                <span className="badge bg-secondary mb-1">Sd-Hr/Action</span>
              </div>
              <p className="lead mb-3">
                A Session who steals corporate secrets through the use of dream-sharing technology 
                is given the inverse task of planting an idea into the mind of a C.E.O.
              </p>
              <p className="mb-0">
                Director: <strong>Christopher Nolan</strong>
              </p>
            </div>
            <div className="col-md-4 text-center mt-3 mt-md-0">
              <div className="ratio ratio-16x9">
                <img 
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1159&q=80" 
                  alt="Inception" 
                  className="img-fluid rounded shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* Theater Selection */}
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="mb-3 border-bottom pb-2">Select Place</h2>
            <div className="d-flex flex-wrap gap-2">
              {theaters.map(theater => (
                <button
                  key={theater}
                  className={`btn ${selectedTheater === theater ? 'btn-primary' : 'btn-outline-primary'} rounded-pill`}
                  onClick={() => {
                    setSelectedTheater(theater);
                    setSelectedSeats([]); // Clear seats when switching theaters
                  }}
                >
                  {theater}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="mb-3 border-bottom pb-2">Select Date</h2>
            <div className="d-flex flex-wrap gap-2">
              {dates.map(date => (
                <button
                  key={date}
                  className={`btn ${selectedDate === date ? 'btn-primary' : 'btn-outline-primary'} rounded-pill`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Showtime Selection */}
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="mb-3 border-bottom pb-2">Select Showtime</h2>
            <div className="d-flex flex-wrap gap-3">
              {showtimes.map(time => (
                <button
                  key={time}
                  className={`btn ${selectedTime === time ? 'btn-success' : 'btn-outline-success'} btn-lg rounded-pill px-4`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Seat Selection */}
        {selectedTime && (
          <>
            <div className="row mb-4">
              <div className="col-12">
                <h2 className="mb-3 border-bottom pb-2">Select Seats</h2>
                
                {/* Screen */}
                <div className="mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                  <div 
                    className="bg-gradient mx-auto rounded" 
                    style={{
                      height: '10px',
                      background: 'linear-gradient(to bottom, #b8b8b8, #7a7a7a)',
                      boxShadow: '0 3px 10px rgba(0,0,0,0.2)'
                    }}
                  ></div>
                  <p className="text-center mt-2 text-muted">Screen</p>
                </div>

                {/* Seats */}
                <div className="text-center">
                  {currentLayout.rows.map(row => (
                    <div key={row} className="mb-2">
                      {Array.from({ length: currentLayout.seatsPerRow }, (_, i) => {
                        const seatId = `${row}${i + 1}`;
                        const isSelected = selectedSeats.includes(seatId);
                        
                        return (
                          <button
                            key={seatId}
                            className={`btn m-1 ${isSelected ? 'btn-danger' : 'btn-success'}`}
                            style={{ width: '40px', height: '40px' }}
                            onClick={() => toggleSeatSelection(seatId)}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                      <span className="ms-2 fw-bold">{row}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="row mb-5">
              <div className="col-md-6 offset-md-3">
                <div className="card shadow">
                  <div className="card-body">
                    <h3 className="card-title border-bottom pb-2">Order Summary</h3>
                    <p className="mb-2">
                      <strong>Movie:</strong> Inception - IMAX Orientation
                    </p>
                    <p className="mb-2">
                      <strong>Theater:</strong> {selectedTheater}
                    </p>
                    <p className="mb-2">
                      <strong>Date & Time:</strong> {selectedDate}, {selectedTime}
                    </p>
                    <p className="mb-2">
                      <strong>Selected Seats:</strong> {selectedSeats.join(', ') || 'None'}
                    </p>
                    <p className="mb-3">
                      <strong>Total:</strong> ${calculateTotal().toFixed(2)}
                    </p>
                    <button 
                      className="btn btn-primary btn-lg w-100"
                      disabled={selectedSeats.length === 0} 
                      onClick={handlePayment}
                    >
                      Get your Tickets
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;



// // App.jsx
// import { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// function App() {
//         const navigate = useNavigate();

//     const handlePayment = () => {
//          alert('Proceeding to payment...')
//          let data =[selectedTheater,selectedDate,selectedTime,selectedSeats]
//          let us = JSON.parse(localStorage.getItem("us"));
//       alert(us.user_id)
//          axios.post("http://localhost:5001/tickets/add", {
//                 name: us.name,
//                 seat_no: selectedSeats,
//                 ticket_no: Math.floor(Math.random() * 10000),
//                 date: selectedDate,
//                 price: 16 * selectedSeats.length,
//                 location: selectedTheater,
//                 event_name: "Inception",
//                 user_id: us.user_id
//               })
//             .then(res => {
//             console.log("Ticket added response:", res.data);
//           })
//           .catch(err => {
//             console.error("Error adding ticket:", err.response ? err.response.data : err);
//           });
//           alert("Ticket Booked Successfully")
          
//         navigate("/paymentdetails");
//     }
//   const [selectedTheater, setSelectedTheater] = useState('Chaplin Cinema');
//   const [selectedDate, setSelectedDate] = useState('Today');
//   const [selectedTime, setSelectedTime] = useState('');
//   const [selectedSeats, setSelectedSeats] = useState([]);

//   const theaters = ['Auditoriam', 'AI_lab', 'ABRoom','Canteen'];
//   const dates = ['Today', 'Tomorrow', 'Wed, 12 Mar', 'Thu, 13 Mar', 'Fri, 14 Mar'];
//   const showtimes = ['10:30 AM', '1:15 PM', '4:00 PM'];
  
//   // Sample seat layout
//   const rows = ['A', 'B', 'C', 'D', 'E', 'F','G'];
//   const seatsPerRow = 8;

//   const toggleSeatSelection = (seatId) => {
//     if (selectedSeats.includes(seatId)) {
//       setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
//     } else {
//       setSelectedSeats([...selectedSeats, seatId]);
//     }
//   };

//   const calculateTotal = () => {
//     return selectedSeats.length * 16; // $16 per seat
//   };

//   return (
//     <div className="container-fluid px-0">
//       {/* Movie Header */}
//       <div className="bg-dark text-white py-4">
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-md-8">
//               <h1 className="display-4 fw-bold">Inception - IMAX Orientation</h1>
//               <div className="d-flex align-items-center mb-2 flex-wrap">
//                 <span className="badge bg-warning me-2 mb-1">Q2m 28min</span>
//                 <span className="badge bg-info me-2 mb-1">8:10</span>
//                 <span className="badge bg-secondary mb-1">Sd-Hr/Action</span>
//               </div>
//               <p className="lead mb-3">
//                 A Session who steals corporate secrets through the use of dream-sharing technology 
//                 is given the inverse task of planting an idea into the mind of a C.E.O.
//               </p>
//               <p className="mb-0">
//                 Director: <strong>Christopher Nolan</strong>
//               </p>
//             </div>
//             <div className="col-md-4 text-center mt-3 mt-md-0">
//               <div className="ratio ratio-16x9">
//                 <img 
//                   src="https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1159&q=80" 
//                   alt="Inception" 
//                   className="img-fluid rounded shadow"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container py-4">
//         {/* Theater Selection */}
//         <div className="row mb-4">
//           <div className="col-12">
//             <h2 className="mb-3 border-bottom pb-2">Select Place</h2>
//             <div className="d-flex flex-wrap gap-2">
//               {theaters.map(theater => (
//                 <button
//                   key={theater}
//                   className={`btn ${selectedTheater === theater ? 'btn-primary' : 'btn-outline-primary'} rounded-pill`}
//                   onClick={() => setSelectedTheater(theater)}
//                 >
//                   {theater}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Date Selection */}
//         <div className="row mb-4">
//           <div className="col-12">
//             <h2 className="mb-3 border-bottom pb-2">Select Date</h2>
//             <div className="d-flex flex-wrap gap-2">
//               {dates.map(date => (
//                 <button
//                   key={date}
//                   className={`btn ${selectedDate === date ? 'btn-primary' : 'btn-outline-primary'} rounded-pill`}
//                   onClick={() => setSelectedDate(date)}
//                 >
//                   {date}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Showtime Selection */}
//         <div className="row mb-4">
//           <div className="col-12">
//             <h2 className="mb-3 border-bottom pb-2">Select Showtime</h2>
//             <div className="d-flex flex-wrap gap-3">
//               {showtimes.map(time => (
//                 <button
//                   key={time}
//                   className={`btn ${selectedTime === time ? 'btn-success' : 'btn-outline-success'} btn-lg rounded-pill px-4`}
//                   onClick={() => setSelectedTime(time)}
//                 >
//                   {time}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Seat Selection */}
//         {selectedTime && (
//           <>
//             <div className="row mb-4">
//               <div className="col-12">
//                 <h2 className="mb-3 border-bottom pb-2">Select Seats</h2>
                
//                 {/* Screen */}
//                 <div className="mb-4 mx-auto" style={{ maxWidth: '600px' }}>
//                   <div 
//                     className="bg-gradient mx-auto rounded" 
//                     style={{
//                       height: '10px',
//                       background: 'linear-gradient(to bottom, #b8b8b8, #7a7a7a)',
//                       boxShadow: '0 3px 10px rgba(0,0,0,0.2)'
//                     }}
//                   ></div>
//                   <p className="text-center mt-2 text-muted">Screen</p>
//                 </div>

//                 {/* Seats */}
//                 <div className="text-center">
//                   {rows.map(row => (
//                     <div key={row} className="mb-2">
//                       {Array.from({ length: seatsPerRow }, (_, i) => {
//                         const seatId = `${row}${i + 1}`;
//                         const isSelected = selectedSeats.includes(seatId);
                        
//                         return (
//                           <button
//                             key={seatId}
//                             className={`btn m-1 ${isSelected ? 'btn-danger' : 'btn-success'}`}
//                             style={{ width: '40px', height: '40px' }}
//                             onClick={() => toggleSeatSelection(seatId)}
//                           >
//                             {i + 1}
//                           </button>
//                         );
//                       })}
//                       <span className="ms-2 fw-bold">{row}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Order Summary */}
//             <div className="row mb-5">
//               <div className="col-md-6 offset-md-3">
//                 <div className="card shadow">
//                   <div className="card-body">
//                     <h3 className="card-title border-bottom pb-2">Order Summary</h3>
//                     <p className="mb-2">
//                       <strong>Movie:</strong> Inception - IMAX Orientation
//                     </p>
//                     <p className="mb-2">
//                       <strong>Theater:</strong> {selectedTheater}
//                     </p>
//                     <p className="mb-2">
//                       <strong>Date & Time:</strong> {selectedDate}, {selectedTime}
//                     </p>
//                     <p className="mb-2">
//                       <strong>Selected Seats:</strong> {selectedSeats.join(', ') || 'None'}
//                     </p>
//                     <p className="mb-3">
//                       <strong>Total:</strong> ${calculateTotal().toFixed(2)}
//                     </p>
//                     <button 
//                       className="btn btn-primary btn-lg w-100"
//                       disabled={selectedSeats.length === 0} onClick={(handlePayment)}
//                     >
//                       Get your Tickets
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;  