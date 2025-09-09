import React from "react";
import {NavLink} from 'react-router-dom';


const Footer = () => {
  return (
  <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
  <ul className="navbar-nav mx-auto justify-content-center">
   <li className="nav-item">
  <NavLink className="nav-link"  to="/contactus">Contact-Us</NavLink>
</li>
<li className="nav-item">
  <NavLink className="nav-link" to="/about">About</NavLink>
</li>
<li className="nav-item">
  <NavLink className="nav-link" to="/privacypolicy">Privacy policy</NavLink>
</li>
  </ul>
</nav>

  );
};

export default Footer;
