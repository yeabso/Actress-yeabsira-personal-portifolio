import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import aboutImage from '../assets/yeabsira-about-photo.jpg';
import './About.css';
import { Bold } from 'lucide-react';
const About = () => {
  const { addToRefs } = useIntersectionObserver();

  return (
    <section id="about" className="about section-padding">
      <div className="container about-container">
        <div ref={addToRefs} className="about-image fade-in">
          {/* Portrait Image */}
          <div
            className="portrait-placeholder"
            style={{
              backgroundImage: `url(${aboutImage})`
            }}
          ></div>

          <div className="experience-badge">
            <span className="years">5+</span>
            <span className="text">Years<br />Experience</span>
          </div>
        </div>

        <div className="about-content">
          <h2 ref={addToRefs} className="fade-in text-gold" style={{ textAlign: 'left' }}>
            Behind the Scenes
          </h2>

          <div ref={addToRefs} className="fade-in stagger-1">
            <p className="about-bio">
              Yeabsira Solomon is a passionate actress trained at the prestigious <strong>Laureate Acting School</strong> and <strong>CW Film Connection</strong> in Addis Ababa.
            </p>
            <p className="about-bio">
              Her strong roots in theater began at Wollo University, where she served as the Vice President of the <em>ሙዳይ ወሎ የጥበብ ማዕድ Theater club</em>, performing in various stage plays. She has also proudly collaborated with the historical <strong>Hager Fikir Theater</strong>.
            </p>
          </div>

          <div ref={addToRefs} className="fade-in stagger-2 info-grid">
            <div className="info-box">
              <h4 className="text-gold">Acting Focus</h4>
              <ul>
                <li>Short Films</li>
                <li>Dstv series Drama</li>
                <li>Theater Productions</li>
                <li>Music Videos</li>
                <li>Advertisements</li>
              </ul>
            </div>

            <div className="info-box">
              <h4 className="text-gold">Professional Profile</h4>
              <ul>
                <li>Software Engineer</li>
                <li>Quality Assurance Manager</li>
                <li>UI/UX Designer</li>
                <li>Tech Project Manager</li>
              </ul>
            </div>
          </div>

          <div ref={addToRefs} className="fade-in stagger-3 physical-stats-container">
            <h4 className="stats-title text-gold">Physical Attributes</h4>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🎂</div>
                <div className="stat-info">
                  <span className="stat-label">Age</span>
                  <span className="stat-value">24</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Bold>📏</Bold></div>
                <div className="stat-info">
                  <span className="stat-label">Height</span>
                  <span className="stat-value">5'6"</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Bold>⚖️</Bold></div>
                <div className="stat-info">
                  <span className="stat-label">Weight</span>
                  <span className="stat-value">52 kg</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Bold>👁️</Bold></div>
                <div className="stat-info">
                  <span className="stat-label">Eye Color</span>
                  <span className="stat-value">Dark Brown</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Bold>✨</Bold></div>
                <div className="stat-info">
                  <span className="stat-label">Hair Color</span>
                  <span className="stat-value">Light Brown</span>
                </div>
              </div>
            </div>
          </div>

          <p ref={addToRefs} className="fade-in stagger-4 about-conclusion">
            Yeabsira uniquely combines her powerful creative performance on stage and screen with strong professional leadership and technical skills in the IT industry. She is not just a performer; she is a dedicated storyteller and team leader.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
