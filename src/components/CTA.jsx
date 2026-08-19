import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg-lines"></div>
      <div className="container cta-container">
        <h2 className="cta-heading">READY TO MOVE<br/>WHAT'S NEXT?</h2>
        <p className="cta-description">
          Tell us what you need to move. We'll help you find the right logistics solution.
        </p>
        <div className="cta-actions">
          <Link to="/quote" className="btn btn-primary cta-btn">GET A QUOTE</Link>
          <Link to="/contact" className="btn btn-secondary cta-btn">TALK TO AN EXPERT</Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
