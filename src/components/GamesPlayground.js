import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GuessNumberGame from '../games/GuessNumberGame';
import ConnectFourGame from '../games/ConnectFourGame';

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const TicTacToeGame = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (squares) => {
    for (const [a, b, c] of WINNING_LINES) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (idx) => {
    if (board[idx] || winner) return;
    const next = [...board];
    next[idx] = isXNext ? 'X' : 'O';
    setBoard(next);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="max-w-xs mx-auto text-center">
      <div className="mb-4 px-4 py-2 rounded-2xl bg-midnight/80 border border-sky/20 text-sm font-semibold text-cream">
        {winner
          ? `Player ${winner} Wins!`
          : isDraw
          ? 'It’s a Draw!'
          : `Next Turn: ${isXNext ? 'X' : 'O'}`}
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-5">
        {board.map((cell, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: cell || winner ? 1 : 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleClick(idx)}
            className={`h-20 rounded-2xl text-2xl font-display font-bold border transition-colors ${
              cell === 'X'
                ? 'bg-blush/15 border-blush/50 text-blush'
                : cell === 'O'
                ? 'bg-sky/15 border-sky/50 text-sky'
                : 'bg-midnight/80 border-sky/20 hover:border-lavender/50 text-cream'
            }`}
          >
            {cell}
          </motion.button>
        ))}
      </div>

      <button
        onClick={resetGame}
        className="w-full py-3 rounded-2xl bg-cream text-midnight font-bold text-sm hover:bg-white transition-colors"
      >
        Reset Board
      </button>
    </div>
  );
};

const GAMES = [
  { id: 'tictactoe', label: 'Tic Tac Toe' },
  { id: 'connectfour', label: 'Connect Four' },
  { id: 'guess', label: 'Guess The Number' },
];

const GamesPlayground = () => {
  const [activeGame, setActiveGame] = useState('tictactoe');

  return (
    <section
      id="games"
      className="relative py-28 z-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(21,23,38,0.55) 0%, rgba(16,20,38,0.45) 52%, rgba(19,23,43,0.55) 100%)',
      }}
    >
      {/* Rotating energy portal rings */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden" aria-hidden="true">
        <motion.svg
          viewBox="0 0 600 600"
          className="w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] opacity-30 will-change-transform"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="300"
            cy="300"
            r="260"
            fill="none"
            stroke="#8DB9D8"
            strokeWidth="1.5"
            strokeDasharray="24 18 6 18"
          />
          <circle
            cx="300"
            cy="300"
            r="210"
            fill="none"
            stroke="#A99AE8"
            strokeWidth="1"
            strokeDasharray="80 30"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 500 500"
          className="absolute w-[380px] h-[380px] sm:w-[490px] sm:h-[490px] opacity-25 will-change-transform"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="250"
            cy="250"
            r="210"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeDasharray="40 24 10 24"
          />
          <circle
            cx="250"
            cy="250"
            r="165"
            fill="none"
            stroke="#E8A8C8"
            strokeWidth="1"
            strokeDasharray="16 20"
          />
        </motion.svg>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-sky font-semibold">
            Interactive Corner
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2 mb-4">
            Games <span className="text-lavender">Playground</span>
          </h2>
          <p className="text-cream/75 max-w-xl mx-auto text-base sm:text-lg">
            Playable versions of Tic Tac Toe, Connect Four, and Guess The Number right inside the portfolio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="watercolor-card rounded-[2rem] p-6 sm:p-10"
        >
          {/* Game Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {GAMES.map((game) => (
              <button
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeGame === game.id
                    ? 'bg-cream text-midnight shadow-lg'
                    : 'bg-midnight/75 border border-sky/25 text-cream/85 hover:border-lavender'
                }`}
              >
                {game.label}
              </button>
            ))}
          </div>

          {activeGame === 'tictactoe' && <TicTacToeGame />}
          {activeGame === 'connectfour' && <ConnectFourGame />}
          {activeGame === 'guess' && <GuessNumberGame />}
        </motion.div>
      </div>
    </section>
  );
};

export default GamesPlayground;
