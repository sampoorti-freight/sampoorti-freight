import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, FileText, BarChart2, Check } from 'lucide-react';
import '../styles/Technology.css';

const Technology = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: <MapPin size={28} />,
      title: "REAL-TIME TRACKING",
      desc: "Monitor shipments with live location and status updates."
    },
    {
      icon: <Navigation size={28} />,
      title: "ROUTE OPTIMIZATION",
      desc: "Optimize routes to reduce transportation time and operational costs."
    },
    {
      icon: <FileText size={28} />,
      title: "DIGITAL DOCUMENTATION",
      desc: "Manage shipping documents and logistics information digitally."
    },
    {
      icon: <BarChart2 size={28} />,
      title: "SMART ANALYTICS",
      desc: "Turn logistics data into useful business insights."
    }
  ];

  return (
    <main className="technology-page">
      {/* 1. Hero Section */}
      <section className="technology-hero">
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" 
          alt="Technology in logistics" 
          className="technology-hero-bg" 
        />
        <div className="technology-hero-overlay"></div>
        <div className="tech-container technology-hero-content">
          <h1>LOGISTICS<br />TECHNOLOGY</h1>
          <p className="technology-hero-subtitle">Smart technology powering faster, safer and more transparent logistics.</p>
          <p className="technology-hero-desc">
            From real-time tracking to intelligent route optimization, our technology helps businesses manage shipments with complete visibility.
          </p>
          <div className="tech-hero-actions">
            <Link to="/track-shipment" className="tech-btn-primary">
              TRACK SHIPMENT
            </Link>
            <Link to="/quote" className="tech-btn-secondary">
              GET A QUOTE
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Technology Features */}
      <section className="tech-features-section tech-section">
        <div className="tech-container">
          <div className="tech-section-header">
            <h2 className="tech-section-title">OUR TECHNOLOGY</h2>
            <div className="tech-section-underline"></div>
            <p className="tech-section-subtitle">
              Technology designed to make every shipment smarter, faster and more transparent.
            </p>
          </div>
          <div className="tech-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="tech-feature-card">
                <div className="tech-icon-wrapper">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Digital Logistics Section */}
      <section className="digital-logistics-section tech-section">
        <div className="tech-container digital-logistics-grid">
          <div className="digital-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
              alt="Data dashboard and analytics" 
              className="digital-main-img" 
            />
          </div>
          <div className="digital-content-wrapper">
            <span className="digital-label">CONNECTED LOGISTICS</span>
            <h2>CONNECTED TECHNOLOGY. COMPLETE VISIBILITY.</h2>
            <p>
              SAMPOORTI connects shipments, warehouses, carriers and customers through one intelligent logistics ecosystem.
            </p>
            <ul className="digital-features-list">
              <li><Check size={24} strokeWidth={3} /> Real-time shipment visibility</li>
              <li><Check size={24} strokeWidth={3} /> Automated shipment updates</li>
              <li><Check size={24} strokeWidth={3} /> Centralized logistics information</li>
              <li><Check size={24} strokeWidth={3} /> Data-driven decision making</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. How Our Technology Works */}
      <section className="tech-how-works-section tech-section">
        <div className="tech-container">
          <div className="tech-section-header">
            <h2 className="tech-section-title">HOW OUR TECHNOLOGY WORKS</h2>
            <div className="tech-section-underline"></div>
            <p className="tech-section-subtitle">
              From booking to delivery, technology keeps every shipment connected.
            </p>
          </div>
          
          <div className="tech-process-grid">
            <div className="tech-process-step">
              <div className="tech-step-number">01</div>
              <h4>BOOK</h4>
              <p>Create and manage your shipment digitally.</p>
            </div>
            <div className="tech-process-step">
              <div className="tech-step-number">02</div>
              <h4>TRACK</h4>
              <p>Monitor your shipment in real time.</p>
            </div>
            <div className="tech-process-step">
              <div className="tech-step-number">03</div>
              <h4>ANALYZE</h4>
              <p>Review shipment performance and logistics insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Technology Statistics Section */}
      <section className="tech-stats-section tech-section">
        <div className="tech-container">
          <div className="tech-stats-grid">
            <div className="tech-stat-item">
              <span className="tech-stat-number">99.9%</span>
              <span className="tech-stat-label">Shipment Visibility</span>
            </div>
            <div className="tech-stat-item">
              <span className="tech-stat-number">24/7</span>
              <span className="tech-stat-label">Tracking Access</span>
            </div>
            <div className="tech-stat-item">
              <span className="tech-stat-number">150+</span>
              <span className="tech-stat-label">Global Locations</span>
            </div>
            <div className="tech-stat-item">
              <span className="tech-stat-number">40%</span>
              <span className="tech-stat-label">Faster Processing</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="tech-cta-section tech-section">
        <div className="tech-container">
          <h2>READY TO EXPERIENCE SMARTER LOGISTICS?</h2>
          <p>Connect your business with a smarter, faster and more transparent logistics network.</p>
          <Link to="/quote" className="tech-btn-primary">
            GET A QUOTE
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Technology;
