
import React, { useState } from 'react';

const NO_TEXTS = [
  "No",
  "are you sure",
  "nice try",
  "really christian?",
  "Wait, reconsider!",
  "Are you absolutely positive?",
  "Don't do this to me!",
  "Pretty please? 🥺",
  "I'll give you cookies! 🍪",
  "Fine, I'll make the YES bigger..."
];

const ValentineProposal: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [isHuge, setIsHuge] = useState(false);

  const handleNo = () => {
    // Increment the text
    setNoCount(prev => (prev + 1) % NO_TEXTS.length);
    
    // Scale the yes button
    const nextScale = yesScale + 0.6;
    setYesScale(nextScale);
    
    // If clicked many times or scale is very large, trigger full page coverage
    // User requested: "If clicked again, make the yes button cover the whole page" 
    // Usually after a few "No" attempts
    if (nextScale > 4) {
      setIsHuge(true);
    }
  };

  if (isHuge) {
    return (
      <div className="fixed inset-0 z-[100] bg-green-500 flex items-center justify-center animate-in fade-in duration-500">
        <button
          onClick={onComplete}
          className="w-full h-full bg-green-500 text-white font-black text-7xl md:text-9xl cursor-pointer hover:bg-green-600 transition flex flex-col items-center justify-center gap-4"
        >
          <span>YES!</span>
          <span className="text-2xl md:text-4xl animate-bounce">💖 CLICK ME 💖</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center space-y-12 max-w-lg mx-auto overflow-visible">
      <div className="space-y-4">
        <div className="text-8xl animate-bounce">💍</div>
        <h1 className="text-5xl md:text-7xl cursive text-red-600 drop-shadow-sm">Will you be my Valentine?</h1>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full mt-10">
        <div className="relative z-50">
          <button
            onClick={onComplete}
            style={{ transform: `scale(${yesScale})` }}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-2xl transition-all duration-300 whitespace-nowrap"
          >
            Yes 💖
          </button>
        </div>

        <button
          onClick={handleNo}
          className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition transform active:scale-90 z-10"
        >
          {NO_TEXTS[noCount]}
        </button>
      </div>

      <div className="pt-20">
        <p className="text-gray-400 italic text-sm">
          (There is only one correct path forward...)
        </p>
      </div>
    </div>
  );
};

export default ValentineProposal;
