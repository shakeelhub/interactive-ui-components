import React, { useState } from 'react';

const BouncyCard = () => {
  const [isJumping, setIsJumping] = useState(false);

  const handleJump = () => {
    if (isJumping) return;
    setIsJumping(true);
    setTimeout(() => setIsJumping(false), 600);
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/60 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <h2 className="text-lg font-semibold text-slate-800">
          Bouncy Card
        </h2>
      </div>
      
      <div className="flex flex-col items-center">
        <div
          onClick={handleJump}
          className={`w-28 h-28 bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 rounded-2xl shadow-lg cursor-pointer transition-all duration-300 transform flex items-center justify-center ${
            isJumping 
              ? 'animate-bounce scale-110 rotate-6 shadow-xl' 
              : 'hover:scale-105 hover:rotate-2'
          }`}
        >
          <span className="text-2xl">✨</span>
        </div>
        <p className="text-center text-slate-600 mt-4 text-sm">
          {isJumping ? "Wheee! 🚀" : "Tap me to bounce!"}
        </p>
      </div>
    </div>
  );
};

export default BouncyCard;