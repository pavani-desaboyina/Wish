
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registration.css";

function Registration() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (name.trim() === "") {
      alert("Please enter your name!");
      return;
    }

    navigate("/birthday", { state: { name: name.trim() } });
  };

  return (
    <div className="hacker-page">
      <div className="terminal-box">
        <p className="terminal-top">WISH.exe — BIRTHDAY SYSTEM</p>

        <h1>IDENTITY REQUIRED</h1>

       

        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleContinue}>
          UNLOCK SURPRISE →
        </button>

        <p className="terminal-footer">
          SYSTEM STATUS: WAITING FOR USER INPUT_
        </p>
      </div>
    </div>
  );
}

export default Registration;
