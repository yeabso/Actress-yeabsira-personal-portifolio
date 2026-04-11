import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Mail, MapPin, Camera } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const { addToRefs } = useIntersectionObserver();

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 ref={addToRefs} className="fade-in">Get In <span className="text-gold">Touch</span></h2>
          <p ref={addToRefs} className="fade-in stagger-1">For casting inquiries, collaborations, or just to say hello.</p>
        </div>

        <div className="contact-container">
          <div ref={addToRefs} className="contact-info fade-in stagger-2">
            <h3>Contact Information</h3>
            <p>Based in Addis Ababa, available for local and international projects.</p>

            <div className="info-items">
              <a href="mailto:contact@yeabsirasolomon.com" className="info-item">
                <Mail className="text-gold" />
                <span>Yeabgod@gmail.com</span>
              </a>
              <a href="#" className="info-item">
                <Camera className="text-gold" />
                <span>@yeabsol</span>
              </a>
              <div className="info-item">
                <MapPin className="text-gold" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>

          <form ref={addToRefs} className="contact-form fade-in stagger-3">
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Subject / Inquiry Type" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Yeabsira Solomon. All Rights Reserved.</p>
        <p className="developed-by">Powered & Developed by <span className="text-gold">SolAl Tech</span></p>
      </footer>
    </section>
  );
};

export default Contact;
