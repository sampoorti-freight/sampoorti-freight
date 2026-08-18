import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const IndustriesHero = () => {
  return (
    <section className="industries-hero">
      <img 
        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop" 
        alt="Large cargo ship at sea" 
        className="industries-hero-bg" 
      />
      <div className="industries-hero-overlay"></div>
      
      <div className="container industries-hero-content">
        <h1>Industries</h1>
        <div className="industries-breadcrumb">
          <Link to="/" className="active">Home</Link>
          <ChevronRight size={16} className="inactive" />
          <span className="inactive">Industries</span>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;
