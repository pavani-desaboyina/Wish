
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Birthday.css";

function Birthday() {

  // Get the name from the previous page
  const location = useLocation();
  const navigate = useNavigate();

  const name = location.state?.name || "Friend";

  return (
    <div className="birthday-page">

     
      {/* Main birthday content */}
      <div className="birthday-content">

        <p className="birthday-small">A SPECIAL DAY FOR YOU ✨</p>

        <h1>HAPPY BIRTHDAY</h1>

        <h2>{name} </h2>
       

        <p className="birthday-message">
          Today is all about you!
        </p>

        <button
          onClick={() => navigate("/cake", { state: { name } })}
        >
          Continue to Cake 🎂
        </button>

      </div>
    </div>
  );
}

export default Birthday;
