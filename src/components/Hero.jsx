import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            GLOBAL LOGISTICS • SUPPLY CHAIN • FREIGHT
          </div>
          <h1 className="hero-heading">
            MOVE THE WORLD.<br/>
            WE MOVE YOUR BUSINESS.
          </h1>
          <p className="hero-subtitle">
            Reliable freight, warehousing and supply-chain solutions designed to move your business faster, smarter and further.
          </p>
          
          <div className="hero-actions">
            <Link to="/quote" className="btn btn-primary hero-btn">
              GET A QUOTE <ArrowRight size={18} />
            </Link>
            <Link to="/track" className="btn btn-secondary hero-btn">
              TRACK SHIPMENT
            </Link>
          </div>
        </div>

        <div className="hero-dashboard">
          <div className="tracking-card">
            <div className="tracking-header">
              <span className="tracking-label">SHIPMENT STATUS</span>
              <span className="tracking-number"># LX-20481</span>
            </div>
            
            <div className="tracking-route">
              <div className="route-point">
                <span className="point-dot active"></span>
                <span className="point-name">Mumbai</span>
              </div>
              <div className="route-line active"></div>
              <div className="route-point">
                <span className="point-dot active"></span>
                <span className="point-name">Dubai</span>
              </div>
              <div className="route-line partial"></div>
              <div className="route-point">
                <span className="point-dot"></span>
                <span className="point-name">Rotterdam</span>
              </div>
            </div>

            <div className="tracking-details">
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className="detail-value status-transit">IN TRANSIT</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">ETA:</span>
                <span className="detail-value">Aug 24, 2026</span>
              </div>
            </div>

            <div className="tracking-progress">
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: '78%' }}></div>
              </div>
              <span className="progress-text">78%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
