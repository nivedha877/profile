import React from 'react';

export const ProjectThumbnail = ({ type }) => {
  switch (type) {
    case 'chocolate':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="chocBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263B55" />
              <stop offset="55%" stopColor="#496D59" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F3BDA5" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#chocBg)" />
          <circle cx="315" cy="58" r="46" fill="#FFF3DF" fillOpacity="0.16" />
          <path d="M0 165 Q110 130 220 162 T400 150 L400 220 L0 220 Z" fill="#17243A" fillOpacity="0.7" />
          {/* Artisan bakery awning & shopfront */}
          <rect x="125" y="75" width="150" height="92" rx="14" fill="#FFF3DF" fillOpacity="0.92" />
          <path d="M115 78 L285 78 L272 102 L128 102 Z" fill="#9273D6" />
          <rect x="176" y="118" width="48" height="49" rx="6" fill="#263B55" />
          <circle cx="152" cy="134" r="12" fill="#F3BDA5" />
          <circle cx="248" cy="134" r="12" fill="#8EC5E8" />
        </svg>
      );

    case 'quiz':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="quizBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#17243A" />
              <stop offset="60%" stopColor="#9273D6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8EC5E8" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#quizBg)" />
          <rect x="75" y="42" width="250" height="136" rx="18" fill="#263B55" stroke="#B9A7E8" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="98" y="64" width="140" height="12" rx="6" fill="#FFF3DF" fillOpacity="0.85" />
          <rect x="98" y="92" width="95" height="28" rx="10" fill="#8EC5E8" fillOpacity="0.3" stroke="#8EC5E8" strokeOpacity="0.6" />
          <rect x="206" y="92" width="95" height="28" rx="10" fill="#A8CFA8" fillOpacity="0.35" stroke="#A8CFA8" strokeOpacity="0.8" />
          <rect x="98" y="132" width="95" height="28" rx="10" fill="#B9A7E8" fillOpacity="0.25" stroke="#B9A7E8" strokeOpacity="0.5" />
          <rect x="206" y="132" width="95" height="28" rx="10" fill="#F3BDA5" fillOpacity="0.25" stroke="#F3BDA5" strokeOpacity="0.5" />
        </svg>
      );

    case 'guess':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="guessBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#17243A" />
              <stop offset="100%" stopColor="#263B55" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#guessBg)" />
          <circle cx="200" cy="110" r="68" fill="#8EC5E8" fillOpacity="0.14" stroke="#8EC5E8" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="200" cy="110" r="46" fill="#B9A7E8" fillOpacity="0.2" stroke="#FFF3DF" strokeOpacity="0.5" strokeDasharray="6 6" />
          <text x="200" y="124" textAnchor="middle" fill="#FFF3DF" fontSize="42" fontWeight="bold" fontFamily="Georgia, serif">
            42?
          </text>
          <circle cx="90" cy="60" r="4" fill="#A8CFA8" />
          <circle cx="315" cy="158" r="5" fill="#F3BDA5" />
          <circle cx="305" cy="54" r="3" fill="#FFF3DF" />
        </svg>
      );

    case 'connect4':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#17243A" />
          <rect x="92" y="34" width="216" height="152" rx="18" fill="#263B55" stroke="#8EC5E8" strokeOpacity="0.35" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => {
              const cx = 128 + col * 36;
              const cy = 68 + row * 42;
              const isPeach = (col === 1 && row === 2) || (col === 2 && row === 1) || (col === 3 && row === 0);
              const isMint = (col === 2 && row === 2) || (col === 3 && row === 2) || (col === 1 && row === 1);
              return (
                <circle
                  key={`${col}-${row}`}
                  cx={cx}
                  cy={cy}
                  r="13"
                  fill={isPeach ? '#F3BDA5' : isMint ? '#A8CFA8' : '#17243A'}
                  stroke="#8EC5E8"
                  strokeOpacity="0.25"
                />
              );
            })
          )}
        </svg>
      );

    case 'tictactoe':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#17243A" />
          <line x1="165" y1="38" x2="165" y2="182" stroke="#8EC5E8" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          <line x1="235" y1="38" x2="235" y2="182" stroke="#8EC5E8" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          <line x1="105" y1="86" x2="295" y2="86" stroke="#8EC5E8" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          <line x1="105" y1="136" x2="295" y2="136" stroke="#8EC5E8" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          {/* O and X */}
          <circle cx="132" cy="62" r="14" stroke="#A8CFA8" strokeWidth="4" fill="none" />
          <circle cx="200" cy="111" r="14" stroke="#A8CFA8" strokeWidth="4" fill="none" />
          <path d="M254 48 L280 74 M280 48 L254 74" stroke="#F3BDA5" strokeWidth="4" strokeLinecap="round" />
          <path d="M119 148 L145 174 M145 148 L119 174" stroke="#F3BDA5" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'college':
    default:
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="colBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263B55" />
              <stop offset="100%" stopColor="#496D59" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#colBg)" />
          <path d="M0 170 Q180 140 400 175 L400 220 L0 220 Z" fill="#17243A" fillOpacity="0.75" />
          <polygon points="200,45 105,95 295,95" fill="#B9A7E8" fillOpacity="0.85" />
          <rect x="122" y="95" width="156" height="72" fill="#FFF3DF" fillOpacity="0.9" />
          <rect x="142" y="112" width="22" height="55" rx="3" fill="#263B55" />
          <rect x="189" y="112" width="22" height="55" rx="3" fill="#263B55" />
          <rect x="236" y="112" width="22" height="55" rx="3" fill="#263B55" />
        </svg>
      );
  }
};
