import React from "react";
import { Link } from "react-router-dom";
import "./Welcome.css";
function Welcome() {
  return (
    <div className="welcome-page">
      <h1>Welcome to Wish 🎂</h1>
      <p>Happy Birthday!</p>
      <p>Let's make your birthday special.</p>

      <Link to="/registration" className="start-btn">
        Start Celebration
      </Link>
    </div>
  );
}

export default Welcome;