import React, { useEffect } from 'react';
import AboutHero from '../components/AboutHero';
import AboutHistory from '../components/AboutHistory';
import AboutHowItWorks from '../components/AboutHowItWorks';
import AboutTeam from '../components/AboutTeam';
import AboutTestimonials from '../components/AboutTestimonials';
import '../styles/About.css';

const About = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <AboutHero />
      <AboutHistory />
      <AboutHowItWorks />
      <AboutTeam />
      <AboutTestimonials />
    </div>
  );
};

export default About;
