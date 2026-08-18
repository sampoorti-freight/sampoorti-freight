import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon"></div>
          <span>LOGISTIX</span>
        </Link>
        
        <div className="navbar-links desktop-only">
          <Link to="/" className={location.pathname === '/' ? 'active-link' : ''}>Home</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active-link' : ''}>About</Link>
          
          <div 
            className="navbar-dropdown-container"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div 
              className={`navbar-dropdown-trigger ${location.pathname.includes('/services') ? 'active-link' : ''}`}
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
            >
              Services <ChevronDown size={16} />
            </div>
            
            <div className={`navbar-dropdown-menu ${servicesDropdownOpen ? 'show' : ''}`}>
              <Link to="/services/air-freight">Air Freight</Link>
              <Link to="/services/ocean-freight">Ocean Freight</Link>
              <Link to="/services/ground-shipping">Ground Shipping</Link>
              <Link to="/services/warehousing">Warehousing</Link>
              <Link to="/services/storage">Storage</Link>
            </div>
          </div>

          <Link to="/industries" className={location.pathname === '/industries' ? 'active-link' : ''}>Industries</Link>
          <Link to="/technology" className={location.pathname === '/technology' ? 'active-link' : ''}>Technology</Link>
          <Link to="/track" className={location.pathname === '/track' ? 'active-link' : ''}>Track Shipment</Link>
          <Link to="/insights" className={location.pathname === '/insights' ? 'active-link' : ''}>Insights</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active-link' : ''}>Contact</Link>
        </div>

        <div className="navbar-actions desktop-only">
          <Link to="/quote" className="btn btn-primary">GET A QUOTE</Link>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/' ? 'active-link' : ''}>Home</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/about' ? 'active-link' : ''}>About</Link>
          
          <div className="mobile-dropdown-container">
            <div 
              className={`mobile-dropdown-trigger ${location.pathname.includes('/services') ? 'active-link' : ''}`}
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            >
              Services <ChevronDown size={20} className={mobileServicesOpen ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown-menu ${mobileServicesOpen ? 'show' : ''}`}>
              <Link to="/services/air-freight" onClick={() => setMobileMenuOpen(false)}>Air Freight</Link>
              <Link to="/services/ocean-freight" onClick={() => setMobileMenuOpen(false)}>Ocean Freight</Link>
              <Link to="/services/ground-shipping" onClick={() => setMobileMenuOpen(false)}>Ground Shipping</Link>
              <Link to="/services/warehousing" onClick={() => setMobileMenuOpen(false)}>Warehousing</Link>
              <Link to="/services/storage" onClick={() => setMobileMenuOpen(false)}>Storage</Link>
            </div>
          </div>

          <Link to="/industries" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/industries' ? 'active-link' : ''}>Industries</Link>
          <Link to="/technology" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/technology' ? 'active-link' : ''}>Technology</Link>
          <Link to="/track" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/track' ? 'active-link' : ''}>Track Shipment</Link>
          <Link to="/insights" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/insights' ? 'active-link' : ''}>Insights</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/contact' ? 'active-link' : ''}>Contact</Link>
          <Link to="/quote" className="btn btn-primary mobile-quote-btn" onClick={() => setMobileMenuOpen(false)}>
            GET A QUOTE
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
