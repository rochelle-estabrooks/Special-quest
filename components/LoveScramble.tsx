
import React, { useState, useEffect } from 'react';

const SCRAMBLED = ["V", "O", "E", "L"];
const CORRECT = "LOVE";

const LoveScramble: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [tiles, setTiles] = useState(SCRAMBLED);
  const [selected, setSelected] = useState<number[]>([]);
  const [order, setOrder] = useState<string[]>([]);

  useEffect(() => {
    if (order.join("") === CORRECT) {
      const timer = setTimeout(onComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [order, onComplete]);

  const toggleTile = (index: number) => {
    if (selected.includes(index)) {
      setOrder(order.filter((_, i) => i !== selected.indexOf(index)));
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
      setOrder([...order, tiles[index]]);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="text-3xl font-bold text-pink-600">Game 2: Love Scramble</h2>
      <p className="text-gray-600">Select letters in the right order!</p>

      <div className="flex gap-4">
        {tiles.map((char, i) => (
          <button
            key={i}
            disabled={selected.includes(i)}
            onClick={() => toggleTile(i)}
            className={`w-16 h-16 rounded-xl text-3xl font-bold shadow-md transition transform active:scale-90 ${
              selected.includes(i) 
              ? "bg-pink-100 text-pink-300 cursor-not-allowed" 
              : "bg-white text-red-500 hover:bg-pink-50 border-2 border-red-200"
            }`}
          >
            {char}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2 min-h-[4rem]">
          {order.map((char, i) => (
            <div key={i} className="w-16 h-16 bg-red-500 text-white rounded-xl flex items-center justify-center text-3xl font-bold animate-pulse">
              {char}
            </div>
          ))}
          {[...Array(4 - order.length)].map((_, i) => (
            <div key={i} className="w-16 h-16 border-2 border-dashed border-red-200 rounded-xl"></div>
          ))}
        </div>
        <button 
          onClick={() => { setOrder([]); setSelected([]); }}
          className="text-pink-400 underline font-medium hover:text-pink-600"
        >
          Reset Order
        </button>
      </div>

      {order.join("") === CORRECT && (
        <div className="text-2xl font-bold text-green-600 animate-bounce">
          Perfectly spelled! 💖
        </div>
      )}
    </div>
  );
};

export default LoveScramble;
