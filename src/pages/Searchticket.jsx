// App.jsx
import { useState } from 'react';
import {useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
      const navigate = useNavigate(); 

    const handleSitting = () => {
        // In a real app, this would navigate to a payment page
        alert('Navigating to Sittingarrange page...');
        navigate("/sittingarrange");
    }
  const [activeCategory, setActiveCategory] = useState('');
  const [searchDate, setSearchDate] = useState('');
  
  const categories = ['Auditoriam', 'AbRoom', 'AI_lab', 'Canteen'];
  
  const events = [
    {
      id: 1,
      title: 'Orientation 1',
      category: 'Auditoriam',
      date: '2025-09-10',
      image: 'https://t3.ftcdn.net/jpg/02/88/89/18/360_F_288891880_pFEipijREYr4Xzg0V6sfcvbLlxqDGwrv.jpg',
      owner: 'Sports Arena',
      trades: '12K'
    },
    {
      id: 2,
      title: 'Orientation 2',
      category: 'Auditoriam',
      date: '2026-08-10',
      image: 'https://t4.ftcdn.net/jpg/02/72/53/21/360_F_272532180_zGbK7PFQKB8oQIoiVKLFVOIWj00MXFTN.jpg',
      owner: 'City Events',
      trades: '8K'
    },
    {
      id: 3,
      title: 'Tech Conference',
      category: 'AbRoom',
      date: '2023-09-05',
      image: 'https://images.stockcake.com/public/2/9/2/292f8e62-8891-41bb-9d82-cf81027244bf_large/tech-conference-speech-stockcake.jpg',
      owner: 'Tech Hub',
      trades: '5K'
    },
    {
      id: 4,
      title: ' Mern- Stack Workshop',
      category: 'AI_lab',
      date: '2023-08-25',
      image: 'https://res.cloudinary.com/dthpnue1d/image/upload/v1726812250/Top_10_Skills_for_MERN_Stack_Developers_b2ead84e33.jpg',
      owner: 'Sports League',
      trades: '15K'
    },
    {
      id: 5,
      title: 'Art Exhibition',
      category: 'Canteen',
      date: '2023-09-10',
      image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80',
      owner: 'Art Gallery',
      trades: '3K'
    },
    {
      id: 6,
      title: 'Business Summit',
      category: 'AI_lab',
      date: '2023-09-18',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80',
      owner: 'Business Network',
      trades: '7K'
    }
  ];

  const filteredEvents = events.filter(event => 
    event.category === activeCategory && 
    (searchDate ? event.date === searchDate : true)
  );

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would trigger an API call
    console.log('Searching for:', activeCategory, searchDate);
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="container-fluid px-0">
      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <h1 className="text-center mb-4 fw-bold">Search for Tickets</h1>
          <p className="text-center mb-4 lead">Find tickets for events by category and date</p>
          
          <form onSubmit={handleSearch}>
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="card shadow-sm">
                  <div className="card-body p-4">
                    <div className="row">
                      <div className="col-md-6 mb-3 mb-md-0">
                        <label className="form-label text-dark fw-semibold">Select Category</label>
                        <div className="d-flex flex-wrap">
                          {categories.map(category => (
                            <button
                              key={category}
                              type="button"
                              className={`btn ${activeCategory === category ? 'btn-primary category-active' : 'btn-light'} category-btn`}
                              onClick={() => setActiveCategory(category)}
                            >
                              {category}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-dark fw-semibold">Date</label>
                        <div className="d-flex">
                          <input 
                            type="date" 
                            className="form-control date-input me-2" 
                            value={searchDate}
                            onChange={(e) => setSearchDate(e.target.value)}
                          />
                          <button type="submit" className="btn btn-primary search-btn">
                            <i className="bi bi-search me-2"></i>Search
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Results Section */}
      <section className="container mb-5">
        <h2 className="mb-4">{activeCategory} Events</h2>
        
        {filteredEvents.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-calendar-x" style={{fontSize: '3rem', color: '#6c757d'}}></i>
            <h4 className="mt-3">No events found</h4>
            <p className="text-muted">Try selecting a different category or date</p>
          </div>
        ) : (
          <div className="row">
            {filteredEvents.map(event => (
              <div key={event.id} className="col-md-6 col-lg-4">
                <div className="card ticket-card shadow-sm">
                  <img src={event.image} className="card-img-top" alt={event.title} />
                  <div className="card-body">
                    <span className="event-date text-primary">
                      <i className="bi bi-calendar-event me-2"></i>
                      {formatDate(event.date)}
                    </span>
                    <h5 className="card-title">{event.title}</h5>
                    <div className="d-flex justify-content-between text-muted mb-3">
                      <span><i className="bi bi-person me-1"></i> {event.owner}</span>
                      <span><i className="bi bi-arrow-left-right me-1"></i> {event.trades} trades</span>
                    </div>
                    <div className="d-grid">
                      <button className="btn btn-outline-primary" onClick={handleSitting}>View Tickets</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

     
    </div>
  );
}

export default App;