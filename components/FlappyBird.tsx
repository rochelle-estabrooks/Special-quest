
import React, { useState, useEffect, useRef, useCallback } from 'react';

const GRAVITY = 0.6;
const JUMP = -8;
const PIPE_WIDTH = 50;
const PIPE_GAP = 160;
const BIRD_SIZE = 40;

const FlappyBird: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [birdPos, setBirdPos] = useState(150);
  const [birdVel, setBirdVel] = useState(0);
  const [score, setScore] = useState(0);
  const [pipes, setPipes] = useState<{ x: number; height: number }[]>([{ x: 400, height: 100 }]);
  const [isRunning, setIsRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();

  const resetGame = () => {
    setBirdPos(150);
    setBirdVel(0);
    setScore(0);
    setPipes([{ x: 400, height: 100 }]);
    setIsRunning(true);
    setGameOver(false);
  };

  const update = useCallback(() => {
    if (!isRunning) return;

    setBirdPos(prev => {
      const next = prev + birdVel;
      // Collision with top or bottom
      if (next > 360 || next < 0) {
        setGameOver(true);
        setIsRunning(false);
        return prev;
      }
      return next;
    });
    setBirdVel(prev => prev + GRAVITY);

    setPipes(prev => {
      // Move all pipes
      const next = prev.map(p => ({ ...p, x: p.x - 3 }));
      
      // Add new pipe and update score when a pipe is passed
      if (next.length > 0 && next[0].x < -PIPE_WIDTH) {
        setScore(s => s + 1);
        next.shift();
        next.push({ x: 400, height: Math.random() * 200 + 50 });
      }
      
      // Collision detection logic
      const birdX = 50;
      const head = next[0];
      // Check if bird is within the horizontal range of the first pipe
      if (head && birdX + BIRD_SIZE > head.x && birdX < head.x + PIPE_WIDTH) {
        // Check if bird hit the top or bottom part of the pipe
        if (birdPos < head.height || birdPos + BIRD_SIZE > head.height + PIPE_GAP) {
          setGameOver(true);
          setIsRunning(false);
        }
      }
      
      return next;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [birdPos, birdVel, isRunning]);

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
      setBirdVel(JUMP);
    } else {
      setBirdVel(JUMP);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-pink-600">Game 3: Flappy Bird</h2>
      <p className="text-gray-500">Score 5 points to pass! Click or tap to jump.</p>
      
      <div 
        ref={canvasRef}
        onClick={handleClick}
        className="relative w-80 h-[400px] bg-sky-200 rounded-2xl border-4 border-pink-300 overflow-hidden cursor-pointer shadow-lg"
      >
        {/* Score */}
        <div className="absolute top-4 left-0 right-0 text-center text-4xl font-black text-white drop-shadow-md z-20">
          {score}
        </div>

        {/* Bird */}
        <div 
          className="absolute left-[50px] transition-transform duration-100"
          style={{ 
            top: birdPos, 
            width: BIRD_SIZE, 
            height: BIRD_SIZE,
            transform: `rotate(${birdVel * 3}deg)`
          }}
        >
          <span className="text-4xl">🐦</span>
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

export default FlappyBird;
