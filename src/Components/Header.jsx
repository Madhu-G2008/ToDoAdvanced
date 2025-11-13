import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="nav-bar">
      <h2 className="logo">To-Do App</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/completed">Completed</Link></li>
        <li><Link to="/history">History</Link></li>
      </ul>
    </nav>
  );
}

export default Header;
