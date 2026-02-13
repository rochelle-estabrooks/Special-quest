
import React, { useEffect, useState } from 'react';

const FinalMessage: React.FC = () => {
  const [showHearts, setShowHearts] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShowHearts(true);
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: 'Our Valentine Quest 💖',
      text: 'I made this for you! Check it out.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or error
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="text-center space-y-8 animate-in fade-in zoom-in duration-1000 p-8">
      <div className="relative">
        <div className="text-9xl animate-pulse">🥰</div>
        {showHearts && [...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl animate-bounce pointer-events-none"
            style={{
              top: `${Math.random() * -100}px`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${Math.random() * 2 + 1}s`
            }}
          >
            ❤️
          </div>
        ))}
      </div>
      
      <h1 className="text-5xl md:text-7xl cursive text-red-600 leading-tight">
        I love you bebe!
      </h1>
      
      <p className="text-2xl text-gray-700 italic max-w-md mx-auto leading-relaxed">
        I made this just for you, hope you enjoyed! <br/>
        You are the best teammate and the cutest Valentine ever. 
      </p>

      <div className="pt-4 flex flex-col items-center gap-4">
        <button 
          onClick={handleShare}
          className={`flex items-center gap-2 px-8 py-3 rounded-full border-2 transition-all font-bold text-lg shadow-lg ${
            copied 
            ? "bg-green-100 border-green-500 text-green-700" 
            : "bg-white border-pink-300 text-pink-500 hover:bg-pink-50 hover:scale-105 active:scale-95"
          }`}
        >
          {copied ? "Link Copied! 🔗" : "Share the Love 💝"}
        </button>
        
        <div className="mt-8">
          <p className="text-red-400 font-bold uppercase tracking-[0.3em] text-xs">Forever & Always</p>
          <div className="flex justify-center gap-4 mt-4">
              <span className="text-2xl animate-bounce" style={{animationDelay: '0s'}}>🌹</span>
              <span className="text-2xl animate-bounce" style={{animationDelay: '0.2s'}}>🧸</span>
              <span className="text-2xl animate-bounce" style={{animationDelay: '0.4s'}}>🍫</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalMessage;
