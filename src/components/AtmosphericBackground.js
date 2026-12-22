import React from 'react';
import { motion } from 'framer-motion';

const AtmosphericBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div className="absolute inset-0 watercolor-canvas" />

      {/* Full-website electric pulse & animated circuit pathways */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-45"
      >
        <defs>
          <linearGradient id="globalCircuitBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#A99AE8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="globalCircuitPurple" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#A99AE8" stopOpacity="0" />
            <stop offset="50%" stopColor="#A99AE8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle circuit traces */}
        <g fill="none" stroke="rgba(141, 185, 216, 0.13)" strokeWidth="1.4">
          <path d="M 0 160 H 280 L 360 240 H 780 L 860 160 H 1440" />
          <path d="M 0 460 H 380 L 460 380 H 960 L 1040 460 H 1440" />
          <path d="M 0 740 H 260 L 340 660 H 880 L 960 740 H 1440" />
          <path d="M 220 0 V 160 M 1140 900 V 740 M 640 240 V 380" />
        </g>

        {/* Traveling electric signal pulses */}
        <motion.path
          d="M 0 160 H 280 L 360 240 H 780 L 860 160 H 1440"
          fill="none"
          stroke="url(#globalCircuitBlue)"
          strokeWidth="2.2"
          strokeDasharray="180 1320"
          animate={{ strokeDashoffset: [1500, -180] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 0 460 H 380 L 460 380 H 960 L 1040 460 H 1440"
          fill="none"
          stroke="url(#globalCircuitPurple)"
          strokeWidth="2.2"
          strokeDasharray="160 1320"
          animate={{ strokeDashoffset: [-160, 1480] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 0 740 H 260 L 340 660 H 880 L 960 740 H 1440"
          fill="none"
          stroke="url(#globalCircuitBlue)"
          strokeWidth="2"
          strokeDasharray="150 1320"
          animate={{ strokeDashoffset: [1470, -150] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  );
};

export default AtmosphericBackground;
