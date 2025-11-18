// src/components/Navigation.jsx
import React from 'react';
import './Navigation.css';
import './App.css';
import { Link } from 'react-router-dom';
function Navigation() {
  return (
    <nav>
      <div className="logoofimage">
        <img src="/homelogo.jpg" alt="logo of our product"/>
      </div>
      <div className="searchbutton">
        <input id="searchbuttonforadditionalthing" type="text" placeholder="Search any relevant content" />
        <img  style={{ cursor: 'pointer' }} src="/logo.png" alt="Search icon"/>  
      </div>
      <ul>
        <li> <Link to="/home" className="Linkstyling">Home</Link></li>
        <li><Link to="/about" className="Linkstyling">About us</Link></li>
        <li><Link to="/Contact" className="Linkstyling">Contact</Link></li>
        <li><Link to="/shoplist" className="Linkstyling">Shop list</Link></li>
        <li><Link to="/AppBlog" className="Linkstyling">Blog </Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;

