import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCTA = () => {
  return (
    <section className="service-cta-section">
      <div className="container">
        <h2>Ready to Move Your Cargo?</h2>
        <p>Our logistics experts are ready to help you find the right transportation and supply chain solution.</p>
        <Link to="/quote" className="btn btn-primary btn-large">
          GET A QUOTE
        </Link>
      </div>
    </section>
  );
};

export default ServiceCTA;
