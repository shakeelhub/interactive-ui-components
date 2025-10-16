import React from 'react';
import ProgressTracker from './components/ProgressTracker';
import BouncyCard from './components/BouncyCard';
import HeartReaction from './components/HeartReaction';
import InfoModal from './components/InfoModal';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        <header className="text-center mb-12">
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-sm border border-white/60">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Interactive UI Playground
            </h1>
            <p className="text-slate-600 text-sm md:text-base">
              Built with React + Tailwind • Made by MD SHAKEEL 
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProgressTracker />
          <BouncyCard />
          <HeartReaction />
          <InfoModal />
        </div>

        <footer className="text-center mt-12">
          <div className="inline-flex items-center gap-2 text-slate-500 text-sm bg-white/50 backdrop-blur-sm rounded-full px-4 py-2">
            <span>Made with</span>
            <span className="text-red-400 animate-pulse">❤️</span>
            <span>by MD SHAKEEL</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;