import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ServiceHero = ({ title, heroImage }) => {
  return (
    <section className="service-hero">
      <img 
        src={heroImage} 
        alt={title} 
        className="service-hero-bg" 
      />
      <div className="service-hero-overlay"></div>
      
      <div className="container service-hero-content">
        <h1>{title}</h1>
        <div className="service-breadcrumb">
          <Link to="/" className="active">Home</Link>
          <ChevronRight size={16} className="inactive" />
          <span className="inactive">Services</span>
          <ChevronRight size={16} className="inactive" />
          <span className="inactive">{title.split(' ').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ')}</span>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
