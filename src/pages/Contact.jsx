import React, { useEffect } from 'react';
import ContactHero from '../components/ContactHero';
import ContactContent from '../components/ContactContent';
import '../styles/Contact.css';

const Contact = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      <ContactHero />
      <ContactContent />
    </div>
  );
};

export default Contact;
