
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">

      {/* Website title */}
      <h2>Travel Explorer</h2>

      {/* Navigation menu */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/paris">Paris</Link></li>
        <li><Link to="/london">London</Link></li>
        <li><Link to="/tokyo">Tokyo</Link></li>
      </ul>

    </nav>
  );
};

export default Navbar;
