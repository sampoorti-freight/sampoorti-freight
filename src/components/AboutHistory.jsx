import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Plane } from 'lucide-react';

const AboutHistory = () => {
  return (
    <section className="about-history">
      <div className="container about-history-grid">
        <div className="about-history-text">
          <div className="section-title-wrapper section-title-left">
            <h2 className="section-title">Our History</h2>
          </div>
          
          <p>
            Founded with a vision to redefine international supply chain logistics, SAMPOORTI has grown from a regional transporter to a global powerhouse. For over two decades, we have continually invested in cutting-edge technology and infrastructure to ensure your goods are handled with the utmost precision.
          </p>
          <p>
            Our commitment to excellence drives everything we do. Whether managing complex freight forwarding or optimizing warehouse distribution, our dedicated team of professionals guarantees reliable, transparent, and seamless logistics solutions tailored to your unique business needs.
          </p>
          
          <div className="about-history-features">
            <div className="history-feature">
              <div className="history-feature-icon">
                <Truck size={24} />
              </div>
              <div className="history-feature-content">
                <h4>Ground Shipping</h4>
                <p>Extensive road networks ensuring safe and timely domestic deliveries.</p>
                <Link to="/services/ground-shipping" className="history-feature-link">Learn More</Link>
              </div>
            </div>
            
            <div className="history-feature">
              <div className="history-feature-icon">
                <Plane size={24} />
              </div>
              <div className="history-feature-content">
                <h4>Air Freight</h4>
                <p>Fast and secure international transport for time-sensitive cargo.</p>
                <Link to="/services/air-freight" className="history-feature-link">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="about-history-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern logistics warehouse interior" 
            className="about-history-image" 
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHistory;
