import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Play } from 'lucide-react';
import './Showreel.css';

const Showreel = () => {
  const { addToRefs } = useIntersectionObserver();

  // We use placeholder thumbnail images and links
  const videos = [
    {
      title: 'Dramatic Monologue',
      category: 'Series Drama',
      thumb: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      title: 'Lead Role - Short Film',
      category: 'Short Film',
      thumb: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      title: 'Tech Commercial',
      category: 'Advertisement',
      thumb: 'https://images.unsplash.com/photo-1533669955142-6a73332af4db?auto=format&fit=crop&w=800&q=80',
      link: '#'
    }
  ];

  return (
    <section id="showreel" className="showreel section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 ref={addToRefs} className="fade-in">Cinematic <span className="text-gold">Showreel</span></h2>
          <p ref={addToRefs} className="fade-in stagger-1">A glimpse into my acting performances on screen.</p>
        </div>

        <div className="video-grid">
          {videos.map((vid, index) => (
            <a 
              key={index} 
              href={vid.link} 
              target="_blank" 
              rel="noreferrer" 
              className={`video-card fade-in stagger-${index + 1}`}
              ref={addToRefs}
            >
              <div className="video-thumb">
                <img src={vid.thumb} alt={vid.title} />
                <div className="play-overlay">
                  <div className="play-btn">
                    <Play size={32} color="#0F0F0F" fill="#0F0F0F" />
                  </div>
                </div>
              </div>
              <div className="video-info">
                <span className="video-category">{vid.category}</span>
                <h3>{vid.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showreel;
