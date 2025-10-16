import React, { useState } from 'react';

const HeartReaction = () => {
  const [isLiked, setIsLiked] = useState(false);
  const [heartClickCount, setHeartClickCount] = useState(0);

  const handleHeartClick = () => {
    setIsLiked(!isLiked);
    setHeartClickCount(prev => prev + 1);
  };

  const getHeartMessage = () => {
    if (heartClickCount === 0) return "Give it a click!";
    if (heartClickCount === 1) return "Yay! First like!";
    if (heartClickCount < 5) return "Thanks for the love!";
    return "You really love this! ❤️";
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/60 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
        <h2 className="text-lg font-semibold text-slate-800">
          Heart Reaction
        </h2>
      </div>
      
      <div className="flex flex-col items-center">
        <button
          onClick={handleHeartClick}
          className="focus:outline-none transform transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <svg
            className={`w-14 h-14 transition-all duration-400 ${
              isLiked 
                ? 'scale-125 fill-red-500 text-red-500 animate-pulse' 
                : 'scale-100 fill-none text-slate-300 hover:text-red-300'
            }`}
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={isLiked ? 1 : 1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <p className="text-center text-slate-600 mt-3 text-sm">
          {getHeartMessage()}
        </p>
        {heartClickCount > 0 && (
          <p className="text-xs text-slate-400 mt-1">
            {heartClickCount} {heartClickCount === 1 ? 'click' : 'clicks'}
          </p>
        )}
      </div>
    </div>
  );
};

export default HeartReaction;