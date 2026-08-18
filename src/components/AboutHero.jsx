import React from 'react';
import { Link } from 'react-router-dom';

const AboutHero = () => {
  return (
    <section className="about-hero">
      <img 
        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop" 
        alt="Large container ship at sea" 
        className="about-hero-bg" 
      />
      <div className="about-hero-overlay"></div>
      
      <div className="container about-hero-content">
        <h1>About Us</h1>
        <div className="about-breadcrumb">
          <Link to="/">Home</Link> <span className="active">&gt; About Us</span>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
