import React from 'react';
import { Check } from 'lucide-react';

const AboutHowItWorks = () => {
  return (
    <section className="about-how-it-works">
      <img 
        src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop" 
        alt="Container port at sunset" 
        className="how-it-works-bg" 
      />
      <div className="how-it-works-overlay"></div>
      
      <div className="container how-it-works-content">
        <div className="section-title-wrapper">
          <h2 className="section-title">How It Works</h2>
        </div>
        
        <div className="how-it-works-grid">
          <div className="how-it-works-card">
            <div className="how-it-works-number">01</div>
            <h3>Choose Your Service</h3>
            <p>
              Select the logistics service that best fits your cargo's requirements, whether it's international air freight, ocean containers, or domestic ground shipping.
            </p>
            <ul className="how-it-works-list">
              <li><Check size={18} /> Flexible shipping options</li>
              <li><Check size={18} /> Expert consultation available</li>
              <li><Check size={18} /> Tailored supply chain solutions</li>
            </ul>
          </div>
          
          <div className="how-it-works-card">
            <div className="how-it-works-number">02</div>
            <h3>Select Your Payment</h3>
            <p>
              Review your transparent, upfront quote and select your preferred payment method. We offer secure processing and flexible invoicing for enterprise partners.
            </p>
            <ul className="how-it-works-list">
              <li><Check size={18} /> Transparent pricing structure</li>
              <li><Check size={18} /> Secure digital transactions</li>
              <li><Check size={18} /> Dedicated account management</li>
            </ul>
          </div>
          
          <div className="how-it-works-card">
            <div className="how-it-works-number">03</div>
            <h3>Tracking Your Order</h3>
            <p>
              Monitor your shipment's journey in real-time through our advanced tracking portal. Stay informed from the moment it leaves the warehouse to final delivery.
            </p>
            <ul className="how-it-works-list">
              <li><Check size={18} /> 24/7 real-time GPS tracking</li>
              <li><Check size={18} /> Automated status notifications</li>
              <li><Check size={18} /> Digital proof of delivery</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHowItWorks;
