import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Timer cleanup for toasts
  useEffect(() => {
    let timer;
    if (showSuccessToast) {
      timer = setTimeout(() => setShowSuccessToast(false), 3500);
    }
    if (showErrorToast) {
      timer = setTimeout(() => setShowErrorToast(false), 3500);
    }
    return () => clearTimeout(timer);
  }, [showSuccessToast, showErrorToast]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessToast(false);
    setShowErrorToast(false);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setErrorMessage('Please enter your email address.');
      setShowErrorToast(true);
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      setShowErrorToast(true);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessToast(true);
      setEmail('');
    }, 800);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="navbar-logo" style={{ marginBottom: '16px' }}>
              <img src="/WhatsApp Image 2026-08-18 at 6.18.46 PM.jpeg" alt="Sampoorti Freight & Forwarding Private Limited" className="company-logo" style={{ height: '50px', width: 'auto', objectFit: 'contain' }} />
            </div>
            <p className="footer-desc">
              Premium international logistics and supply chain solutions.
            </p>
            <div className="footer-newsletter">
              <span className="newsletter-label">GET LOGISTICS INSIGHTS</span>
              <form className="newsletter-input-group" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-primary footer-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
                </button>
              </form>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-title">COMPANY</h4>
              <Link to="/about">About</Link>
              <a href="#">Leadership</a>
              <a href="#">Careers</a>
              <a href="#">Sustainability</a>
            </div>
            <div className="link-group">
              <h4 className="link-title">SERVICES</h4>
              <Link to="/services/air-freight">Air Freight</Link>
              <Link to="/services/ocean-freight">Ocean Freight</Link>
              <Link to="/services/ground-shipping">Road Transport</Link>
              <Link to="/services/warehousing">Warehousing</Link>
              <a href="#">Customs</a>
            </div>
            <div className="link-group">
              <h4 className="link-title">RESOURCES</h4>
              <Link to="/track">Track Shipment</Link>
              <Link to="/insights">Insights</Link>
              <a href="#">FAQ</a>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2026 SAMPOORTI FREIGHT & FORWARDING. All rights reserved.
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      <div className={`footer-custom-toast success ${showSuccessToast ? 'show' : ''}`}>
        <CheckCircle2 size={24} className="toast-icon-success" />
        <div className="toast-content">
          <span className="toast-title">Subscription successful!</span>
          <span className="toast-desc">Thank you for subscribing.</span>
        </div>
      </div>

      {/* Error Toast */}
      <div className={`footer-custom-toast error ${showErrorToast ? 'show' : ''}`}>
        <div className="toast-content">
          <span className="toast-title">{errorMessage}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
