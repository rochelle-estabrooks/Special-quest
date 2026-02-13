
import React, { useState, useEffect, useRef, useCallback } from 'react';

const GRAVITY = 0.6;
const JUMP = -8;
const PIPE_WIDTH = 50;
const PIPE_GAP = 160;
const DUCK_SIZE = 40;

const FlappyDuck: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [duckPos, setDuckPos] = useState(150);
  const [duckVel, setDuckVel] = useState(0);
  const [score, setScore] = useState(0);
  const [pipes, setPipes] = useState<{ x: number; height: number }[]>([{ x: 400, height: 100 }]);
  const [isRunning, setIsRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();

  const resetGame = () => {
    setDuckPos(150);
    setDuckVel(0);
    setScore(0);
    setPipes([{ x: 400, height: 100 }]);
    setIsRunning(true);
    setGameOver(false);
  };

  const update = useCallback(() => {
    if (!isRunning) return;

    setDuckPos(prev => {
      const next = prev + duckVel;
      if (next > 360 || next < 0) {
        setGameOver(true);
        setIsRunning(false);
        return prev;
      }
      return next;
    });
    setDuckVel(prev => prev + GRAVITY);

    setPipes(prev => {
      const next = prev.map(p => ({ ...p, x: p.x - 3 }));
      
      if (next.length > 0 && next[0].x < -PIPE_WIDTH) {
        setScore(s => s + 1);
        next.shift();
        next.push({ x: 400, height: Math.random() * 200 + 50 });
      }
      
      // Collision
      const duckX = 50;
      const head = next[0];
      if (head && duckX + DUCK_SIZE > head.x && duckX < head.x + PIPE_WIDTH) {
        if (duckPos < head.height || duckPos + DUCK_SIZE > head.height + PIPE_GAP) {
          setGameOver(true);
          setIsRunning(false);
        }
      }
      
      return next;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [duckPos, duckVel, isRunning]);

  useEffect(() => {
    if (isRunning) {
      requestRef.current = requestAnimationFrame(update);
    }
    return () => cancelAnimationFrame(requestRef.current!);
  }, [isRunning, update]);

  useEffect(() => {
    if (score >= 5) {
      setIsRunning(false);
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
  }, [score, onComplete]);

  const handleClick = () => {
    if (gameOver) {
      resetGame();
    } else if (!isRunning) {
      setIsRunning(true);
      setDuckVel(JUMP);
    } else {
      setDuckVel(JUMP);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-pink-600">Game 3: Flappy Valentine</h2>
      <p className="text-gray-500">Score 5 points to pass! Click to jump.</p>
      
      <div 
        ref={canvasRef}
        onClick={handleClick}
        className="relative w-80 h-[400px] bg-sky-200 rounded-2xl border-4 border-pink-300 overflow-hidden cursor-pointer shadow-lg"
      >
        {/* Score */}
        <div className="absolute top-4 left-0 right-0 text-center text-4xl font-black text-white drop-shadow-md z-20">
          {score}
        </div>

        {/* Duck */}
        <div 
          className="absolute left-[50px] transition-transform duration-100"
          style={{ 
            top: duckPos, 
            width: DUCK_SIZE, 
            height: DUCK_SIZE,
            transform: `rotate(${duckVel * 3}deg)`
          }}
        >
          <span className="text-4xl">🦆</span>
        </div>

        {/* Pipes */}
        {pipes.map((p, i) => (
          <React.Fragment key={i}>
            <div 
              className="absolute bg-rose-400 border-l-4 border-rose-600"
              style={{ left: p.x, top: 0, width: PIPE_WIDTH, height: p.height }}
            ></div>
            <div 
              className="absolute bg-rose-400 border-l-4 border-rose-600"
              style={{ left: p.x, top: p.height + PIPE_GAP, width: PIPE_WIDTH, height: 400 - (p.height + PIPE_GAP) }}
            ></div>
          </React.Fragment>
        ))}

        {/* Overlays */}
        {!isRunning && !gameOver && score < 5 && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white font-bold text-2xl z-30">
            Click to Start
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-red-500/50 flex flex-col items-center justify-center text-white font-bold text-2xl z-30">
            <span>Try Again!</span>
            <span className="text-sm">Click to restart</span>
          </div>
        )}

        {score >= 5 && (
            <div className="absolute inset-0 bg-green-500/50 flex items-center justify-center text-white font-bold text-2xl z-30 animate-pulse">
            Success! 🌟
          </div>
        )}
      </div>
    </div>
  );
};

export default FlappyDuck;
