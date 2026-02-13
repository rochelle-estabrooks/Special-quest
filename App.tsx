
import React, { useState, useCallback } from 'react';
import { GameState } from './types';
import Intro from './components/Intro';
import WordleGame from './components/WordleGame';
import LoveScramble from './components/LoveScramble';
import TugOfWar from './components/TugOfWar';
import MemoryMatch from './components/MemoryMatch';
import CupidArchery from './components/CupidArchery';
import ValentineProposal from './components/ValentineProposal';
import FinalMessage from './components/FinalMessage';
import ProgressBar from './components/ProgressBar';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [progress, setProgress] = useState(0);

  const nextGame = useCallback(() => {
    switch (gameState) {
      case GameState.INTRO:
        setGameState(GameState.WORDLE);
        setProgress(20);
        break;
      case GameState.WORDLE:
        setGameState(GameState.SCRAMBLE);
        setProgress(40);
        break;
      case GameState.SCRAMBLE:
        setGameState(GameState.TUG);
        setProgress(60);
        break;
      case GameState.TUG:
        setGameState(GameState.MEMORY);
        setProgress(80);
        break;
      case GameState.MEMORY:
        setGameState(GameState.ARCHERY);
        setProgress(100);
        break;
      case GameState.ARCHERY:
        setGameState(GameState.PROPOSAL);
        break;
      case GameState.PROPOSAL:
        setGameState(GameState.ACCEPTED);
        break;
    }
  }, [gameState]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#fff5f7] relative overflow-hidden">
      {/* Background Hearts */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              fontSize: `${Math.random() * 20 + 20}px`
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <div className="z-10 w-full max-w-2xl flex flex-col items-center">
        {gameState !== GameState.INTRO && 
         gameState !== GameState.PROPOSAL && 
         gameState !== GameState.ACCEPTED && (
          <ProgressBar current={progress} />
        )}

        <div className="w-full mt-4">
          {gameState === GameState.INTRO && <Intro onStart={nextGame} />}
          {gameState === GameState.WORDLE && <WordleGame onComplete={nextGame} />}
          {gameState === GameState.SCRAMBLE && <LoveScramble onComplete={nextGame} />}
          {gameState === GameState.TUG && <TugOfWar onComplete={nextGame} />}
          {gameState === GameState.MEMORY && <MemoryMatch onComplete={nextGame} />}
          {gameState === GameState.ARCHERY && <CupidArchery onComplete={nextGame} />}
          {gameState === GameState.PROPOSAL && <ValentineProposal onComplete={nextGame} />}
          {gameState === GameState.ACCEPTED && <FinalMessage />}
        </div>
      </div>
    </div>
  );
};

export default App;
