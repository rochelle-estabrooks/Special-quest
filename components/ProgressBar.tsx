
import React from 'react';

interface ProgressBarProps {
  current: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current }) => {
  return (
    <div className="w-full bg-pink-100 rounded-full h-4 mb-6 shadow-inner border border-pink-200">
      <div
        className="bg-red-400 h-full rounded-full transition-all duration-1000 ease-out shadow-md"
        style={{ width: `${current}%` }}
      ></div>
      <p className="text-center text-xs mt-2 font-bold text-pink-400 uppercase tracking-widest">
        Quest Completion: {current}%
      </p>
    </div>
  );
};

export default ProgressBar;
