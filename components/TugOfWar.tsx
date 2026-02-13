
import React, { useState, useEffect, useCallback } from 'react';

const TugOfWar: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  // position ranges from -100 (Cupid wins) to 100 (Player wins)
  const [position, setPosition] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [tapEffect, setTapEffect] = useState(false);

  const pullStrength = 8;
  const cpuStrength = 0.5;

  const handleTap = () => {
    if (isFinished) return;
    setPosition(prev => Math.min(prev + pullStrength, 100));
    setTapEffect(true);
    setTimeout(() => setTapEffect(false), 100);
  };

  useEffect(() => {
    if (isFinished) return;

    const interval = setInterval(() => {
      setPosition(prev => {
        const next = prev - cpuStrength;
        if (next <= -100) return -100;
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isFinished]);

  useEffect(() => {
    if (position >= 100 && !isFinished) {
      setIsFinished(true);
      setTimeout(onComplete, 1500);
    }
  }, [position, isFinished, onComplete]);

  // Calculate percentage for styling (0 to 100)
  const progressPercent = ((position + 100) / 200) * 100;

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-pink-600">Game 3: Tug of Love</h2>
        <p className="text-gray-500 italic">Tap fast to pull the heart to your side!</p>
      </div>

      <div className="relative w-full max-w-md h-32 flex items-center justify-center bg-white rounded-3xl border-4 border-pink-200 shadow-inner px-8">
        {/* The Rope */}
        <div className="absolute w-4/5 h-2 bg-pink-100 rounded-full"></div>
        
        {/* Opponent Side */}
        <div className="absolute left-4 flex flex-col items-center">
          <span className="text-3xl">🏹</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase">Cupid</span>
        </div>

        {/* Player Side */}
        <div className="absolute right-4 flex flex-col items-center">
          <span className="text-3xl">💖</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase">You</span>
        </div>

        {/* The Sliding Heart */}
        <div 
          className={`absolute transition-all duration-75 text-5xl select-none ${tapEffect ? 'scale-125' : 'scale-100'}`}
          style={{ left: `calc(${progressPercent}% - 24px)` }}
        >
          ❤️
        </div>
      </div>

      <div className="w-full max-w-md">
         <button
          onClick={handleTap}
          className={`w-full py-6 rounded-2xl font-black text-2xl shadow-xl transition transform active:scale-95 ${
            isFinished 
            ? "bg-green-500 text-white cursor-default" 
            : "bg-red-500 hover:bg-red-600 text-white animate-pulse"
          }`}
        >
          {isFinished ? "YOU WON! ✨" : "PULL! 👆"}
        </button>
      </div>

      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className={`w-3 h-3 rounded-full ${position > (i * 20) ? 'bg-red-400' : 'bg-gray-200'}`}
          ></div>
        ))}
      </div>

      {isFinished && (
        <div className="text-2xl font-bold text-green-600 animate-bounce">
          Victory! Your love is strong! ❤️
        </div>
      )}
    </div>
  );
};

export default TugOfWar;
