import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronUp, Plane, Ship, Truck, Factory, Package, ShoppingCart, Car, Activity, Coffee, Monitor, Zap } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close Industries dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIndustriesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Close mobile menu and desktop dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const handleDropdownEnter = (menuName) => {
    setActiveDropdown(menuName);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  const servicesLinks = [
    { name: 'Ocean Freight', path: '/services/ocean-freight', icon: Ship },
    { name: 'Air Freight', path: '/services/air-freight', icon: Plane },
    { name: 'Ground Shipping', path: '/services/ground-shipping', icon: Truck },
    { name: 'Warehousing', path: '/services/warehousing', icon: Factory }
  ];



  const isIndustryActive = location.pathname.includes('/industries');
  const isServiceActive = location.pathname.includes('/services');

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/WhatsApp Image 2026-08-18 at 6.18.46 PM.jpeg" alt="Sampoorti Freight & Forwarding Private Limited" className="company-logo" />
        </Link>
        
        <div className="navbar-links desktop-only">
          <Link to="/" className={location.pathname === '/' ? 'active-link' : ''}>Home</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active-link' : ''}>About</Link>
          
          <div 
            className="premium-dropdown-container"
            onMouseEnter={() => handleDropdownEnter('services')}
            onMouseLeave={handleDropdownLeave}
          >
            <div 
              className={`premium-dropdown-trigger ${isServiceActive ? 'active-link' : ''}`}
            >
              SERVICES <ChevronDown size={16} className={`dropdown-arrow ${activeDropdown === 'services' ? 'open' : ''}`} />
            </div>
            
            <div className={`premium-dropdown-menu services-menu ${activeDropdown === 'services' ? 'show' : ''}`}>
              {servicesLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={idx}
                    to={link.path} 
                    className={`premium-dropdown-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveDropdown(null)}
                  >
                    <Icon className="dropdown-item-icon" size={18} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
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
              className={`mobile-dropdown-trigger ${location.pathname.includes('/services') && !isIndustryActive ? 'active-link' : ''}`}
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            >
              Services <ChevronDown size={20} className={mobileServicesOpen ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown-menu ${mobileServicesOpen ? 'show' : ''}`}>
              {servicesLinks.map((link, idx) => (
                <Link 
                  key={idx}
                  to={link.path} 
                  onClick={() => setMobileMenuOpen(false)} 
                  className={location.pathname === link.path ? 'active-dropdown-item' : ''}
                >
                  {link.name}
                </Link>
              ))}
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
