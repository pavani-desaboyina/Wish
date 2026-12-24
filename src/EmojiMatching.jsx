
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./EmojiMatching.css";

const emojis = ["🎂", "🎈", "🎁", "❤️", "🥳", "🎉"];

function shuffleCards() {
  const cards = [...emojis, ...emojis].map((emoji, index) => ({
    id: index,
    emoji: emoji
  }));

  return cards.sort(() => Math.random() - 0.5);
}

function EmojiMatching() {
  const location = useLocation();
  const navigate = useNavigate();

  const name = location.state?.name || "Friend";

  const [cards] = useState(() => shuffleCards());
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [isChecking, setIsChecking] = useState(false);

  const handleCardClick = (card) => {
    if (
      isChecking ||
      matchedCards.includes(card.id) ||
      flippedCards.some((item) => item.id === card.id)
    ) {
      return;
    }

    if (flippedCards.length === 0) {
      setFlippedCards([card]);
    } else {
      const firstCard = flippedCards[0];

      setFlippedCards([firstCard, card]);
      setIsChecking(true);

      setTimeout(() => {
        if (firstCard.emoji === card.emoji) {
          setMatchedCards((prev) => [
            ...prev,
            firstCard.id,
            card.id
          ]);
        }

        setFlippedCards([]);
        setIsChecking(false);
      }, 800);
    }
  };

  const gameCompleted = matchedCards.length === 12;

  return (
    <div className="emoji-page">

      <div className="emoji-container">

        <h1>Emoji Memory Match 🧩</h1>

        <p>Find all matching emoji pairs, {name}!</p>

        <div className="emoji-grid">

          {cards.map((card) => {
            const isFlipped =
              flippedCards.some((item) => item.id === card.id);

            const isMatched = matchedCards.includes(card.id);

            return (
              <button
                key={card.id}
                className={`emoji-card ${
                  isFlipped || isMatched ? "visible" : ""
                } ${isMatched ? "matched" : ""}`}
                onClick={() => handleCardClick(card)}
                disabled={isFlipped || isMatched || isChecking}
              >
                {isFlipped || isMatched ? card.emoji : "?"}
              </button>
            );
          })}

        </div>

        <h3>
          Matches: {matchedCards.length / 2} / 6
        </h3>

        {gameCompleted && (
          <div className="game-success">
            <h2>You Won! 🎉</h2>
            <p>Great job, {name}! ❤️</p>

            <button
              onClick={() => navigate("/card", { state: { name } })}
            >
              Open Birthday Card 💌
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default EmojiMatching;
