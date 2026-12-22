import React from 'react';
import AtmosphericBackground from './components/AtmosphericBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GamesPlayground from './components/GamesPlayground';
import JourneySection from './components/JourneySection';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-midnight text-cream selection:bg-sky/30 selection:text-cream">
      <AtmosphericBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GamesPlayground />
        <JourneySection />
        <Contact />
      </main>
    </div>
  );
}

export default App;
