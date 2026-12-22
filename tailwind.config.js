/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#171923',
        twilight: '#30394C',
        sky: '#8DB9D8',
        lavender: '#A99AE8',
        magical: '#8A79D6',
        mint: '#9AC7B8',
        forest: '#3D5A58',
        cream: '#E9E2D8',
        peach: '#E8A8C8',
        blush: '#E8A8C8',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      animation: {
        'cloud-slow': 'cloudDrift 44s linear infinite',
        'cloud-medium': 'cloudDrift 30s linear infinite',
        'sunbeam': 'sunbeamPulse 8s ease-in-out infinite',
      },
      keyframes: {
        cloudDrift: {
          '0%': { transform: 'translateX(-10%)' },
          '50%': { transform: 'translateX(10%)' },
          '100%': { transform: 'translateX(-10%)' },
        },
        sunbeamPulse: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.65' },
        },
      },
    },
  },
  plugins: [],
};
