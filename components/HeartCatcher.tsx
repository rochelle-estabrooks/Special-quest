
import React, { useState, useEffect, useCallback } from 'react';

const HEART_SPEED = 4;
const SPAWN_RATE = 800;
const GAME_TIME = 15; // seconds

interface Heart {
  id: number;
  x: number;
  y: number;
  icon: string;
}

const HeartCatcher: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [isFinished, setIsFinished] = useState(false);

  const spawnHeart = useCallback(() => {
    const icons = ["❤️", "💖", "💘", "💝", "💗"];
    const newHeart: Heart = {
      id: Date.now() + Math.random(),
      x: Math.random() * 280,
      y: -50,
      icon: icons[Math.floor(Math.random() * icons.length)]
    };
    setHearts(prev => [...prev, newHeart]);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (score >= 10) {
        setIsFinished(true);
        setTimeout(onComplete, 2000);
      } else {
        // Reset if didn't catch enough
        setTimeLeft(GAME_TIME);
        setScore(0);
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    const spawner = setInterval(spawnHeart, SPAWN_RATE);

    return () => {
      clearInterval(timer);
      clearInterval(spawner);
    };
  }, [timeLeft, spawnHeart, score, onComplete]);

  useEffect(() => {
    const mover = setInterval(() => {
      setHearts(prev => 
        prev
          .map(h => ({ ...h, y: h.y + HEART_SPEED }))
          .filter(h => h.y < 450)
      );
    }, 16);
    return () => clearInterval(mover);
  }, []);

  const catchHeart = (id: number) => {
    setScore(s => s + 1);
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-pink-600">Game 5: Heart Catcher</h2>
      <p className="text-gray-500">Catch at least 10 hearts before time runs out!</p>
      
      <div className="flex justify-between w-full max-w-xs text-xl font-bold">
        <span className="text-red-500">Score: {score}/10</span>
        <span className="text-pink-400">Time: {timeLeft}s</span>
      </div>

      <div className="relative w-80 h-[400px] bg-pink-50 rounded-2xl border-4 border-pink-200 overflow-hidden shadow-inner cursor-crosshair">
        {hearts.map(h => (
          <div
            key={h.id}
            onClick={() => catchHeart(h.id)}
            className="absolute text-4xl select-none transform transition-transform hover:scale-125 cursor-pointer"
            style={{ left: h.x, top: h.y }}
          >
            {h.icon}
          </div>
        ))}

        {isFinished && (
          <div className="absolute inset-0 bg-green-500/50 flex flex-col items-center justify-center text-white font-bold text-2xl z-30 animate-pulse text-center p-4">
            <span>You caught them all!</span>
            <span>Final Challenge Unlocked...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeartCatcher;
