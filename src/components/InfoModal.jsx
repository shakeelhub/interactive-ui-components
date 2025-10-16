import React, { useState } from 'react';

const InfoModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/60 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
        <h2 className="text-lg font-semibold text-slate-800">
          About This Project
        </h2>
      </div>
      
      <div className="flex justify-center">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-slate-700 to-slate-800 text-white px-5 py-2.5 rounded-xl font-medium hover:from-slate-600 hover:to-slate-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-sm"
        >
          Learn More
        </button>
      </div>

      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors duration-200 p-1 rounded-full hover:bg-slate-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800">
                Hey there! 👋
              </h3>
              <div className="space-y-2 text-slate-600">
                <p>
                  This is my interactive UI components playground built from scratch.
                </p>
                <p>
                  Each component has custom animations and smooth interactions.
                </p>
              </div>
              <div className="pt-2 text-sm text-slate-500">
                <p>Feel free to play around with everything!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoModal;