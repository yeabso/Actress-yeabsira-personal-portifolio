import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { X } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
  const { addToRefs } = useIntersectionObserver();
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: 'file:///C:/Users/lenovo/.gemini/antigravity/brain/d34597d9-9c38-49c1-8686-7f633d172000/gallery_1_1775217267669.png', alt: 'Tech Commercial Shot' },
    { src: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?auto=format&fit=crop&w=800&q=80', alt: 'Headshot' },
    { src: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80', alt: 'Theater Performance' },
    { src: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80', alt: 'Behind the Scenes' }
  ];

  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 ref={addToRefs} className="fade-in">Gallery <span className="text-gold">&</span> Stills</h2>
        </div>

        <div className="gallery-grid">
          {images.map((img, index) => (
            <div 
              key={index}
              ref={addToRefs}
              className={`gallery-item hover-zoom-container fade-in stagger-${index % 4}`}
              onClick={() => setSelectedImage(img.src)}
            >
              <img src={img.src} alt={img.alt} className="hover-zoom-img" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
            <X size={32} />
          </button>
          <img src={selectedImage} alt="Enlarged gallery view" className="lightbox-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;
