import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { X } from 'lucide-react';
import './Gallery.css';

import img1 from '../assets/gallery-img-1.jpg';
import img2 from '../assets/gallery-img-2.jpg';
import img3 from '../assets/gallery-img-3.jpg';
import img4 from '../assets/gallery-img-4.png';
import img5 from '../assets/gallery-img-5.png';
import img6 from '../assets/gallery-img-6.png';
import img7 from '../assets/gallery-img-7.jpg';
import img8 from '../assets/gallery-img-8.jpg';

const Gallery = () => {
  const { addToRefs } = useIntersectionObserver();
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: img1, alt: 'Gallery Image 1' },
    { src: img2, alt: 'Gallery Image 2' },
    { src: img3, alt: 'Gallery Image 3' },
    { src: img4, alt: 'Gallery Image 4' },
    { src: img5, alt: 'Gallery Image 5' },
    { src: img6, alt: 'Gallery Image 6' },
    { src: img7, alt: 'Gallery Image 7' },
    { src: img8, alt: 'Gallery Image 8' }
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
