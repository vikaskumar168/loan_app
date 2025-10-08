import React from "react";
import { useNavigate } from "react-router-dom";
import "./welcome.css";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <header>
        <h1>Welcome to <span className="name">Straive</span> Bank</h1>
        <p>Your trusted partner in financial growth.</p>
      </header>
      <div className="button-group">
        <button onClick={() => navigate("/login")}>Existing customer(Click to login)</button>
        <button onClick={() => navigate("/register")}>Open an Account</button>
      </div>
    </div>
  );
}
