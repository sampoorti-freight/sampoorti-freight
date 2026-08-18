import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/AboutSplit.css';

const AboutSplit = () => {
  return (
    <section className="about-section">
      <div className="container about-container">
        <div className="about-visual">
          <div className="about-image-wrapper">
            {/* Placeholder for high-quality logistics image */}
            <div className="about-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop')" }}></div>
            <div className="about-badge">
              <span className="badge-number">20+</span>
              <span className="badge-text">YEARS OF MOVING BUSINESS</span>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <div className="section-eyebrow">WHO WE ARE</div>
          <h2 className="section-heading">LOGISTICS BUILT<br/>AROUND YOUR BUSINESS.</h2>
          <p className="section-description">
            We don't just transport cargo from point A to point B. We act as a strategic extension of your supply chain, engineering reliable, high-speed routes that keep your promises and propel your growth.
          </p>
          
          <div className="about-principles">
            <div className="principle-item">
              <span className="principle-number">01</span>
              <span className="principle-title">RELIABILITY</span>
            </div>
            <div className="principle-item">
              <span className="principle-number">02</span>
              <span className="principle-title">VISIBILITY</span>
            </div>
            <div className="principle-item">
              <span className="principle-number">03</span>
              <span className="principle-title">SPEED</span>
            </div>
          </div>
          
          <a href="/about" className="about-link">
            Discover Our Story <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSplit;
