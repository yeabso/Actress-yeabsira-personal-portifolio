import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Showreel from './components/Showreel';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Showreel />
        <Experience />
        <Gallery />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
