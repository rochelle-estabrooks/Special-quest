
import React, { useState, useEffect } from 'react';

const WORD = "HEART";

const WordleGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    if (isWon) {
      const timer = setTimeout(onComplete, 2000);
      return () => clearTimeout(timer);
    }
  }, [isWon, onComplete]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentGuess.length !== 5) return;
    
    const newGuesses = [...guesses, currentGuess.toUpperCase()];
    setGuesses(newGuesses);
    if (currentGuess.toUpperCase() === WORD) {
      setIsWon(true);
    }
    setCurrentGuess("");
  };

  const getStatus = (letter: string, index: number, word: string) => {
    if (WORD[index] === letter) return "bg-green-500 text-white border-green-600";
    if (WORD.includes(letter)) return "bg-yellow-500 text-white border-yellow-600";
    return "bg-gray-400 text-white border-gray-500";
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-pink-600">Game 1: Word Match</h2>
      <p className="text-sm text-gray-500">Guess the 5-letter love word (Hint: H _ _ _ T)</p>
      
      <div className="grid grid-rows-6 gap-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex gap-2">
            {[...Array(5)].map((_, j) => {
              const letter = guesses[i]?.[j] || (i === guesses.length ? currentGuess[j] : "");
              const isSubmitted = i < guesses.length;
              const statusClass = isSubmitted ? getStatus(letter, j, guesses[i]) : "bg-white border-pink-200";
              
              return (
                <div
                  key={j}
                  className={`w-12 h-12 md:w-14 md:h-14 border-2 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 ${statusClass}`}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {!isWon && guesses.length < 6 && (
        <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-xs">
          <input
            autoFocus
            type="text"
            maxLength={5}
            value={currentGuess}
            onChange={(e) => setCurrentGuess(e.target.value.toUpperCase())}
            className="flex-1 p-3 border-2 border-pink-300 rounded-lg text-center font-bold text-xl uppercase focus:outline-none focus:border-red-400"
            placeholder="TYPE..."
          />
          <button type="submit" className="bg-red-500 text-white px-6 rounded-lg font-bold hover:bg-red-600 transition">
            GO
          </button>
        </form>
      )}

      {isWon && (
        <div className="text-2xl font-bold text-green-600 animate-bounce">
          Correct! Moving on... ✨
        </div>
      )}
    </div>
  );
};

export default WordleGame;
