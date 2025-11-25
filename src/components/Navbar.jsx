import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "12px 20px", borderBottom: "1px solid #ddd" ,backgroundColor:"lightgreen"}}>
      <Link to="/requests" style={{ marginRight: 12 }}>Requests</Link>
      {!token ? (
        <>
          <Link to="/" style={{ marginRight: 8 }}>Login</Link>
          <Link to="/register">Register</Link>
        </>
      ) : (
        <button onClick={handleLogout} style={{backgroundColor:"lightcoral"}}>Logout</button>
      )}
      <h1>Welcome to Apartment Maintenance System</h1>
    </nav>
  );
}