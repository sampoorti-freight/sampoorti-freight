import React from 'react';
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
          <button className="btn btn-primary cta-btn">GET A QUOTE</button>
          <button className="btn btn-secondary cta-btn">TALK TO AN EXPERT</button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
