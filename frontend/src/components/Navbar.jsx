import React from "react";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Military Asset Management</h2>
      <ul>
        <li>Home</li>
        <li>Assets</li>
        <li>Logout</li>
      </ul>
    </nav>
  );
}

export default Navbar;
