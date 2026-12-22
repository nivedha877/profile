import React, { useState } from 'react';
import App from './App';
import GuessNumberGame from './games/GuessNumberGame';

const Router = () => {
  const [currentPage, setCurrentPage] = useState('portfolio');

  if (currentPage === 'game') {
    return (
      <div>
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setCurrentPage('portfolio')}
            className="bg-white/90 backdrop-blur-md text-gray-800 px-4 py-2 rounded-full shadow-lg hover:bg-white transition-all duration-300 flex items-center space-x-2"
          >
            <span>← Back to Portfolio</span>
          </button>
        </div>
        <GuessNumberGame />
      </div>
    );
  }

  return <App onNavigateToGame={() => setCurrentPage('game')} />;
};

export default Router;