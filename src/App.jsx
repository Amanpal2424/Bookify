import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";     // Add this
import Login from "./pages/Login"; 
import Events from "./pages/Events"  // Add this
import "./App.css";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contactus from "./pages/Contactus"; 
import Register from "./pages/Register";
import Privacypolicy from "./pages/Privacypolicy";
import Learnmore from "./pages/Learnmore";
import Refund from "./Admindashboard/Refund";
// import EventsTickets from "./Admindashboard/Eventticket";
import UserManagement from "./Admindashboard/Usermanagement";
import Dashboard from  "./components/Dashboard" // Add this
// import Logout from "./pages/Logout";
import Searchticket from "./pages/Searchticket";
import Sittingarrange from "./pages/Sittingarrange";
import Paymentdetails from "./pages/Paymentdetails";
import AdminDashboard from "./Admindashboard/adminDashboard";
import Eventsmanagement from "./Admindashboard/Eventsmanagement";
import Ticketsmanagement from "./Admindashboard/Ticketsmanagement";
import Addnewevent from "./Admindashboard/Addnewevent"



function App() {
  return (
    <>
       <header>
        <Navbar />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path ="/dashboard" element={<Dashboard/>}/>
        {/* <Route path ="/Logout" element={<Logout/>}/> */}
         <Route path ="/searchticket" element={<Searchticket/>}/>
         <Route path ="/sittingarrange" element={<Sittingarrange/>}/>
          <Route path ="/paymentdetails" element={<Paymentdetails/>}/>
          <Route path ="/contactus" element={<Contactus/>}/>
           <Route path ="/privacypolicy" element={<Privacypolicy/>}/>
             <Route path ="/learnmore" element={<Learnmore/>}/>
        <Route path="/usermanagement" element={<UserManagement />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        {/* <Route path="/eventtickets" element={<EventsTickets />} /> */}
        <Route path="/refund" element={<Refund />} />
          <Route path="/eventsmanagement" element={<Eventsmanagement />} />
        <Route path="/ticketsmanagement" element={<Ticketsmanagement />} />
        <Route path="/addnewevent" element={<Addnewevent />} />
        


    
      </Routes>

      <Footer>
        <Footer />
      </Footer> 

      {/* <Profilesetting/> */}
      {/* <UserManagement /> */}
      {/* <EventsTickets/> */}
      {/* <Refund/> */}
      
     
  
      
    </>
  );
}

export default App;
