# Nivedha S - Portfolio

A modern, responsive portfolio website built with React, Tailwind CSS, and GSAP animations.

## Features

- ✨ Modern and clean design
- 🎨 Smooth GSAP animations
- 📱 Fully responsive layout
- ⚡ Fast and optimized
- 🎯 Interactive sections
- 🌈 Beautiful gradients and hover effects

## Technologies Used

- **React** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Animation library with ScrollTrigger
- **Modern JavaScript** - ES6+ features

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.js      # Navigation header
│   ├── Hero.js        # Hero section with intro
│   ├── About.js       # About me section
│   ├── Skills.js      # Skills and technologies
│   ├── Projects.js    # Featured projects
│   ├── Education.js   # Education and experience
│   └── Contact.js     # Contact information
├── App.js             # Main app component
├── index.js           # Entry point
└── index.css          # Global styles with Tailwind
```

## Customization

- Update personal information in each component
- Modify colors in `tailwind.config.js`
- Add new projects in `Projects.js`
- Update skills in `Skills.js`
- Customize animations in individual components

## Deployment

The app can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## License

This project is open source and available under the [MIT License](LICENSE).