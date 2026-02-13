
import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="text-center space-y-8">
      <h1 className="text-6xl md:text-8xl cursive text-red-600 drop-shadow-lg">A Special Quest</h1>
      <p className="text-xl text-gray-700 italic">Complete all 5 mini-games to unlock a special message...</p>
      <div className="flex justify-center">
        <button
          onClick={onStart}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-xl transition transform hover:scale-110 active:scale-95 flex items-center gap-3"
        >
          Begin Quest <span>💖</span>
        </button>
      </div>
    </div>
  );
};

export default Intro;
