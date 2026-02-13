
import React, { useState, useEffect } from 'react';

const ICONS = ["💖", "🌹", "🧸", "🍫", "💌", "💍"];
const DECK = [...ICONS, ...ICONS].sort(() => Math.random() - 0.5);

const MemoryMatch: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [cards, setCards] = useState(DECK);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (flipped.length === 2) {
      setDisabled(true);
      const [first, second] = flipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  }, [flipped, cards, matched]);

  useEffect(() => {
    if (matched.length === cards.length) {
      setTimeout(onComplete, 1500);
    }
  }, [matched, cards, onComplete]);

  const handleFlip = (index: number) => {
    if (disabled || flipped.includes(index) || matched.includes(index)) return;
    setFlipped([...flipped, index]);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-pink-600">Game 4: Memory Match</h2>
      <p className="text-gray-500">Find all the romantic pairs!</p>

      <div className="grid grid-cols-4 gap-3">
        {cards.map((icon, i) => {
          const isFlipped = flipped.includes(i) || matched.includes(i);
          return (
            <div
              key={i}
              onClick={() => handleFlip(i)}
              className={`w-16 h-20 md:w-20 md:h-24 rounded-xl cursor-pointer transition-all duration-500 transform perspective-1000 ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              <div className={`relative w-full h-full text-4xl flex items-center justify-center rounded-xl border-2 border-pink-200 shadow-md ${
                isFlipped ? "bg-white" : "bg-gradient-to-br from-pink-400 to-red-400"
              }`}>
                {isFlipped ? icon : "?"}
              </div>
            </div>
          );
        })}
      </div>

      {matched.length === cards.length && (
        <div className="text-2xl font-bold text-green-600 animate-bounce">
          You have a great memory! ❤️
        </div>
      )}
    </div>
  );
};

export default MemoryMatch;
