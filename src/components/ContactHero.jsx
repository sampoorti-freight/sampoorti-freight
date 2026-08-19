import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <img 
        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop" 
        alt="Large cargo ship at sea" 
        className="contact-hero-bg" 
      />
      <div className="contact-hero-overlay"></div>
      
      <div className="container contact-hero-content">
        <h1>LET'S MOVE YOUR BUSINESS</h1>
        <p className="contact-hero-subtitle">Have a shipment to plan or a logistics challenge to solve? Our team is ready to help.</p>
        <div className="contact-breadcrumb">
          <Link to="/" className="active">Home</Link>
          <ChevronRight size={16} className="inactive" />
          <span className="inactive">Contact</span>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
