import React, { useEffect } from 'react';
import IndustriesHero from '../components/IndustriesHero';
import IndustriesGrid from '../components/IndustriesGrid';
import IndustriesServices from '../components/IndustriesServices';
import IndustriesTestimonials from '../components/IndustriesTestimonials';
import '../styles/Industries.css';

const Industries = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="industries-page">
      <IndustriesHero />
      <IndustriesGrid />
      <IndustriesServices />
      <IndustriesTestimonials />
    </div>
  );
};

export default Industries;
