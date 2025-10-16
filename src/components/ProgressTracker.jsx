import React, { useState } from 'react';

const ProgressTracker = () => {
  const [progress, setProgress] = useState(50);

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/60 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
        <h2 className="text-lg font-semibold text-slate-800">
          Progress Tracker
        </h2>
      </div>
      
      <div className="space-y-5">
        <div className="relative">
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500 ease-out flex items-center justify-end"
              style={{ width: `${progress}%` }}
            >
              <div className="w-4 h-4 bg-white rounded-full mr-1 shadow-sm"></div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>0%</span>
            <span className="font-medium text-blue-600">{progress}%</span>
            <span>100%</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <label className="text-sm text-slate-600 block">
            Slide to adjust: <span className="font-semibold text-blue-600">{progress}% complete</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-500 [&::-webkit-slider-thumb]:shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;