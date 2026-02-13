
import React, { useState, useEffect, useRef, useCallback } from 'react';

const TARGET_WIDTH = 60;
const GAME_HEIGHT = 400;
const GAME_WIDTH = 320;

const CupidArchery: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [score, setScore] = useState(0);
  const [targetX, setTargetX] = useState(0);
  const [targetDir, setTargetDir] = useState(1);
  const [arrows, setArrows] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isWon, setIsWon] = useState(false);
  const gameRef = useRef<HTMLDivElement>(null);

  // Target movement
  useEffect(() => {
    if (isWon) return;
    const interval = setInterval(() => {
      setTargetX(prev => {
        const next = prev + targetDir * 4;
        if (next > GAME_WIDTH - TARGET_WIDTH || next < 0) {
          setTargetDir(d => -d);
        }
        return next;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [targetDir, isWon]);

  // Arrow movement and collision
  useEffect(() => {
    if (isWon) return;
    const interval = setInterval(() => {
      setArrows(prev => {
        const next = prev.map(a => ({ ...a, y: a.y - 10 }));
        const filtered = next.filter(a => {
          // Check collision with target
          if (a.y < 60 && a.y > 20 && a.x + 20 > targetX && a.x < targetX + TARGET_WIDTH) {
            setScore(s => s + 1);
            return false;
          }
          return a.y > -20;
        });
        return filtered;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [targetX, isWon]);

  useEffect(() => {
    if (score >= 5 && !isWon) {
      setIsWon(true);
      setTimeout(onComplete, 1500);
    }
  }, [score, isWon, onComplete]);

  const shoot = (e: React.MouseEvent) => {
    if (isWon) return;
    if (!gameRef.current) return;
    
    const rect = gameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 10; // Center arrow emoji
    
    setArrows(prev => [...prev, { id: Date.now(), x, y: GAME_HEIGHT - 40 }]);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-pink-600">Game 5: Cupid's Aim</h2>
      <p className="text-gray-500">Tap to shoot the moving heart! Hit it 5 times.</p>
      
      <div className="text-2xl font-bold text-red-500">Score: {score}/5</div>

      <div 
        ref={gameRef}
        onClick={shoot}
        className="relative w-80 h-[400px] bg-pink-50 rounded-2xl border-4 border-pink-200 overflow-hidden shadow-inner cursor-crosshair"
      >
        {/* The Target */}
        <div 
          className="absolute top-10 text-5xl transition-transform"
          style={{ left: targetX, width: TARGET_WIDTH }}
        >
          🎯
          <div className="absolute inset-0 flex items-center justify-center text-xl mt-1">❤️</div>
        </div>

        {/* The Arrows */}
        {arrows.map(arrow => (
          <div
            key={arrow.id}
            className="absolute text-3xl"
            style={{ left: arrow.x, top: arrow.y }}
          >
            🏹
          </div>
        ))}

        {/* Shooter indicator at bottom */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center text-4xl opacity-50 pointer-events-none">
          👼
        </div>

        {isWon && (
          <div className="absolute inset-0 bg-green-500/50 flex flex-col items-center justify-center text-white font-bold text-2xl z-30 animate-pulse text-center p-4">
            <span>Bullseye!</span>
            <span>You've won the quest!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CupidArchery;
