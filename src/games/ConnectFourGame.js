import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ROWS = 6;
const COLS = 7;

const createEmptyBoard = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(null));

const checkWinner = (board, row, col, player) => {
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dr, dc] of directions) {
    let count = 1;
    for (let step = 1; step < 4; step++) {
      const r = row + dr * step;
      const c = col + dc * step;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
        count++;
      } else {
        break;
      }
    }
    for (let step = 1; step < 4; step++) {
      const r = row - dr * step;
      const c = col - dc * step;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
        count++;
      } else {
        break;
      }
    }
    if (count >= 4) return true;
  }
  return false;
};

const ConnectFourGame = () => {
  const [board, setBoard] = useState(createEmptyBoard);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const dropDisc = (col) => {
    if (winner || isDraw) return;

    let targetRow = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][col] === null) {
        targetRow = r;
        break;
      }
    }
    if (targetRow === -1) return;

    const nextBoard = board.map((r) => [...r]);
    nextBoard[targetRow][col] = currentPlayer;
    setBoard(nextBoard);

    if (checkWinner(nextBoard, targetRow, col, currentPlayer)) {
      setWinner(currentPlayer);
      return;
    }

    const full = nextBoard[0].every((cell) => cell !== null);
    if (full) {
      setIsDraw(true);
      return;
    }

    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setCurrentPlayer(1);
    setWinner(null);
    setIsDraw(false);
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="mb-5 px-4 py-2.5 rounded-2xl bg-midnight/85 border border-sky/20 text-sm font-semibold text-cream flex items-center justify-center gap-2">
        {winner ? (
          <span>Player {winner} Wins!</span>
        ) : isDraw ? (
          <span>It&apos;s a Draw!</span>
        ) : (
          <>
            <span
              className={`w-3 h-3 rounded-full inline-block ${
                currentPlayer === 1 ? 'bg-blush' : 'bg-sky'
              }`}
            />
            <span>Player {currentPlayer}&apos;s Turn</span>
          </>
        )}
      </div>

      <div className="p-3 sm:p-4 rounded-3xl bg-twilight/70 border border-sky/25 inline-block mb-5">
        <div className="grid grid-cols-7 gap-2">
          {board.map((row, rIdx) =>
            row.map((cell, cIdx) => (
              <motion.button
                key={`${rIdx}-${cIdx}`}
                whileHover={!winner && !isDraw ? { scale: 1.08 } : undefined}
                whileTap={!winner && !isDraw ? { scale: 0.94 } : undefined}
                onClick={() => dropDisc(cIdx)}
                aria-label={`Drop disc in column ${cIdx + 1}`}
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full border transition-colors ${
                  cell === 1
                    ? 'bg-blush border-cream/50 shadow-[0_0_12px_rgba(232,168,200,0.45)]'
                    : cell === 2
                    ? 'bg-sky border-cream/50 shadow-[0_0_12px_rgba(141,185,216,0.45)]'
                    : 'bg-midnight/90 border-sky/20 hover:border-lavender/50'
                }`}
              />
            ))
          )}
        </div>
      </div>

      <div>
        <button
          onClick={resetGame}
          className="px-8 py-3 rounded-2xl bg-cream text-midnight font-bold text-sm hover:bg-white transition-colors"
        >
          Reset Board
        </button>
      </div>
    </div>
  );
};

export default ConnectFourGame;
