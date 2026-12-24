
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CakeCutting.css";

function CakeCutting() {
  const location = useLocation();
  const navigate = useNavigate();

  const name = location.state?.name || "Friend";

  const [candlesBlown, setCandlesBlown] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);

  return (
    <div className="cake-page">

      <div className="cake-box">

        <div className="cake-display">
          {cakeCut ? "🍰" : "🎂"}
        </div>

        {!candlesBlown && (
          <>
            <h2>{name}, make a wish and blow the candles!</h2>

            <button onClick={() => setCandlesBlown(true)}>
              Blow Candles 🕯️
            </button>
          </>
        )}

        {candlesBlown && !cakeCut && (
          <>
            <h2>Now it's time to cut the cake!</h2>

            <button onClick={() => setCakeCut(true)}>
              Cut the Cake 🎂
            </button>
          </>
        )}

        {cakeCut && (
          <>
            <h2>Yay! Enjoy your cake! ❤️</h2>

            <button onClick={() => navigate("/emoji", { state: { name } })}>
              Next Surprise ✨
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default CakeCutting;
