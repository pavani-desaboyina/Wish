import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./Welcome";
import Registration from "./Registration";
import Birthday from "./Birthday";
import CakeCutting from "./CakeCutting";
import EmojiMatching from "./EmojiMatching";
import BirthdayCard from "./BirthdayCard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <div className="app-container">

        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/birthday" element={<Birthday />} />
          <Route path="/cake" element={<CakeCutting />} />
          <Route path="/emoji" element={<EmojiMatching />} />
          <Route path="/card" element={<BirthdayCard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;