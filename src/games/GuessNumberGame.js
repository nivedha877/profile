import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GuessNumberGame = () => {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('');
  const [gameStatus, setGameStatus] = useState('playing');
  const maxAttempts = 7;
  const [gameHistory, setGameHistory] = useState([]);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const newNumber = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(newNumber);
    setGuess('');
    setAttempts(0);
    setMessage('Guess a secret number between 1 and 100');
    setGameStatus('playing');
    setGameHistory([]);
  };

  const handleGuess = () => {
    const guessNum = parseInt(guess, 10);
    if (!guess || Number.isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
      setMessage('Please enter a valid number between 1 and 100');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setGameHistory([...gameHistory, { guess: guessNum, attempt: newAttempts }]);

    if (guessNum === targetNumber) {
      setMessage(`You found it in ${newAttempts} ${newAttempts === 1 ? 'try' : 'tries'}!`);
      setGameStatus('won');
    } else if (newAttempts >= maxAttempts) {
      setMessage(`Out of tries — the secret number was ${targetNumber}`);
      setGameStatus('lost');
    } else {
      const remaining = maxAttempts - newAttempts;
      if (guessNum < targetNumber) {
        setMessage(`Too low — aim higher (${remaining} ${remaining === 1 ? 'try' : 'tries'} left)`);
      } else {
        setMessage(`Too high — aim lower (${remaining} ${remaining === 1 ? 'try' : 'tries'} left)`);
      }
    }
    setGuess('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="flex justify-between items-center mb-5 text-xs font-semibold">
        <span className="px-3.5 py-1.5 rounded-full bg-midnight/85 border border-sky/25 text-sky">
          Attempts: {attempts}/{maxAttempts}
        </span>
        <span className="px-3.5 py-1.5 rounded-full bg-midnight/85 border border-lavender/25 text-lavender">
          Range: 1–100
        </span>
      </div>

      <div
        className={`text-center p-4 rounded-2xl mb-5 border text-sm font-medium ${
          gameStatus === 'won'
            ? 'bg-forest/40 border-mint/45 text-mint'
            : gameStatus === 'lost'
            ? 'bg-peach/15 border-peach/45 text-peach'
            : 'bg-midnight/75 border-sky/20 text-cream'
        }`}
      >
        {message}
      </div>

      {gameStatus === 'playing' ? (
        <div className="space-y-3 mb-5">
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter 1 – 100"
            min="1"
            max="100"
            className="w-full px-5 py-3.5 text-xl text-center rounded-2xl bg-midnight/90 border border-sky/30 text-cream placeholder-cream/40 focus:border-lavender focus:outline-none transition-colors"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGuess}
            className="w-full py-3.5 rounded-2xl bg-cream text-midnight font-bold text-base hover:bg-white transition-colors shadow-lg"
          >
            Make Guess
          </motion.button>
        </div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={startNewGame}
          className="w-full py-3.5 rounded-2xl bg-mint text-midnight font-bold text-base hover:bg-cream transition-colors shadow-lg mb-5"
        >
          Play Again
        </motion.button>
      )}

      {gameHistory.length > 0 && (
        <div className="border-t border-sky/15 pt-4">
          <p className="text-xs uppercase tracking-wider text-cream/65 mb-2.5">
            Your Guesses
          </p>
          <div className="flex flex-wrap gap-2">
            {gameHistory.map((item, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                  item.guess === targetNumber
                    ? 'bg-forest/50 border-mint text-mint'
                    : item.guess < targetNumber
                    ? 'bg-sky/15 border-sky/40 text-sky'
                    : 'bg-peach/15 border-peach/40 text-peach'
                }`}
              >
                {item.guess}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GuessNumberGame;
