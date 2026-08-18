import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="navbar-logo">
              <div className="logo-icon"></div>
              <span>LOGISTIX</span>
            </div>
            <p className="footer-desc">
              Premium international logistics and supply chain solutions.
            </p>
            <div className="footer-newsletter">
              <span className="newsletter-label">GET LOGISTICS INSIGHTS</span>
              <div className="newsletter-input-group">
                <input type="email" placeholder="Enter your email" className="newsletter-input" />
                <button className="btn btn-primary">SUBSCRIBE</button>
              </div>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-title">COMPANY</h4>
              <a href="#">About</a>
              <a href="#">Leadership</a>
              <a href="#">Careers</a>
              <a href="#">Sustainability</a>
            </div>
            <div className="link-group">
              <h4 className="link-title">SERVICES</h4>
              <a href="#">Air Freight</a>
              <a href="#">Ocean Freight</a>
              <a href="#">Road Transport</a>
              <a href="#">Warehousing</a>
              <a href="#">Customs</a>
            </div>
            <div className="link-group">
              <h4 className="link-title">RESOURCES</h4>
              <a href="#">Track Shipment</a>
              <a href="#">Insights</a>
              <a href="#">FAQ</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2026 LOGISTIX. All rights reserved.
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
