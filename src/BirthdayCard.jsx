
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BirthdayCard.css";

function BirthdayCard() {
  const location = useLocation();
  const navigate = useNavigate();

  const name = location.state?.name || "Friend";

  return (
    <div className="card-page">

      <div className="card-sparkle sparkle1">✦</div>
      <div className="card-sparkle sparkle2">✧</div>
      <div className="card-sparkle sparkle3">♡</div>

      <div className="birthday-card">

        <p className="card-label">
          A SPECIAL WISH
        </p>

        <h1>Happy Birthday</h1>

        <h2>{name}!</h2>

        

        <p className="card-message">
          May your days be filled with endless happiness,
          your heart with beautiful memories,
          and your life with wonderful surprises.

          Never stop dreaming, smiling and shining.
          You deserve all the beautiful things life has to offer!
        </p>

        

        <p className="card-ending">

            <br></br>
          Wishing you a beautiful year ahead!
        </p>

        <h3> HAPPY BIRTHDAY ONCE AGAIN</h3>

        <button onClick={() => navigate("/")}>
          Back to Home 🏠
        </button>

      </div>
    </div>
  );
}

export default BirthdayCard;
