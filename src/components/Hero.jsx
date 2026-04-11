import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const { addToRefs } = useIntersectionObserver();

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>

      {/* 
        This inline style uses the absolute path to the generated AI artifact image placeholder.
        The user can easily replace it later in the CSS or code.
      */}
      <div
        className="hero-background"
        style={{
          backgroundImage: `url('file:///C:/Users/lenovo/.gemini/antigravity/brain/d34597d9-9c38-49c1-8686-7f633d172000/hero_cinematic_1775217001158.png')`
        }}
      ></div>

      <div className="hero-content container">
        <h2 ref={addToRefs} className="fade-in padding-top-small text-gold subtitle">
          Actress | Performer | Host | Software Engineer
        </h2>

        <h1 ref={addToRefs} className="fade-in stagger-1 title">
          Yeabsira Solomon
        </h1>

        <p ref={addToRefs} className="fade-in stagger-2 tagline">
          "Passionate storyteller and Tech-savy profetional bringing characters to life."
        </p>

        <div ref={addToRefs} className="fade-in stagger-3 hero-actions">
          <a href="#showreel" className="btn btn-primary">
            <Play size={18} /> Watch Showreel
          </a>
          <a href="#contact" className="btn btn-outline">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
