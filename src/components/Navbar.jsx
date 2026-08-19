import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronUp, Plane, Ship, Truck, Factory, Package } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  
  // New Industries Dropdown State
  const [industriesDropdownOpen, setIndustriesDropdownOpen] = useState(false);
  
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  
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
        setIndustriesDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIndustriesDropdownOpen(false);
  }, [location.pathname]);

  const toggleIndustries = (e) => {
    e.stopPropagation();
    setIndustriesDropdownOpen(!industriesDropdownOpen);
  };

  const industriesLinks = [
    { name: 'Air Freight', path: '/services/air-freight', icon: Plane },
    { name: 'Ocean Freight', path: '/services/ocean-freight', icon: Ship },
    { name: 'Ground Shipping', path: '/services/ground-shipping', icon: Truck },
    { name: 'Warehousing', path: '/services/warehousing', icon: Factory },
    { name: 'Storage', path: '/services/storage', icon: Package },
  ];

  const isIndustryActive = industriesLinks.some(link => location.pathname === link.path);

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
            className="navbar-dropdown-container"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div 
              className={`navbar-dropdown-trigger ${location.pathname.includes('/services') && !isIndustryActive ? 'active-link' : ''}`}
            >
              Services <ChevronDown size={16} />
            </div>
            
            <div className={`navbar-dropdown-menu ${servicesDropdownOpen ? 'show' : ''}`}>
              <Link to="/services/air-freight" className={location.pathname === '/services/air-freight' ? 'active-dropdown-item' : ''}>Air Freight</Link>
              <Link to="/services/ocean-freight" className={location.pathname === '/services/ocean-freight' ? 'active-dropdown-item' : ''}>Ocean Freight</Link>
              <Link to="/services/ground-shipping" className={location.pathname === '/services/ground-shipping' ? 'active-dropdown-item' : ''}>Ground Shipping</Link>
              <Link to="/services/warehousing" className={location.pathname === '/services/warehousing' ? 'active-dropdown-item' : ''}>Warehousing</Link>
              <Link to="/services/storage" className={location.pathname === '/services/storage' ? 'active-dropdown-item' : ''}>Storage</Link>
            </div>
          </div>

          {/* Premium Industries Dropdown */}
          <div className="premium-dropdown-container" ref={dropdownRef}>
            <button 
              className={`premium-dropdown-trigger ${isIndustryActive || location.pathname === '/industries' ? 'active-link' : ''}`}
              onClick={toggleIndustries}
              aria-expanded={industriesDropdownOpen}
            >
              INDUSTRIES 
              {industriesDropdownOpen ? (
                <ChevronUp size={16} className="dropdown-arrow open" />
              ) : (
                <ChevronDown size={16} className="dropdown-arrow" />
              )}
            </button>
            
            <div className={`premium-dropdown-menu ${industriesDropdownOpen ? 'show' : ''}`}>
              {industriesLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={idx} 
                    to={link.path} 
                    className={`premium-dropdown-item ${isActive ? 'active' : ''}`}
                    onClick={() => setIndustriesDropdownOpen(false)}
                  >
                    <Icon className="dropdown-item-icon" size={20} />
                    <span>{link.name}</span>
                    {isActive && <div className="active-indicator"></div>}
                  </Link>
                );
              })}
            </div>
          </div>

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
              <Link to="/services/air-freight" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/services/air-freight' ? 'active-dropdown-item' : ''}>Air Freight</Link>
              <Link to="/services/ocean-freight" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/services/ocean-freight' ? 'active-dropdown-item' : ''}>Ocean Freight</Link>
              <Link to="/services/ground-shipping" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/services/ground-shipping' ? 'active-dropdown-item' : ''}>Ground Shipping</Link>
              <Link to="/services/warehousing" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/services/warehousing' ? 'active-dropdown-item' : ''}>Warehousing</Link>
              <Link to="/services/storage" onClick={() => setMobileMenuOpen(false)} className={location.pathname === '/services/storage' ? 'active-dropdown-item' : ''}>Storage</Link>
            </div>
          </div>

          <div className="mobile-dropdown-container">
            <div 
              className={`mobile-dropdown-trigger ${isIndustryActive || location.pathname === '/industries' ? 'active-link' : ''}`}
              onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
            >
              Industries <ChevronDown size={20} className={mobileIndustriesOpen ? 'rotate' : ''} />
            </div>
            <div className={`mobile-dropdown-menu ${mobileIndustriesOpen ? 'show' : ''}`}>
              {industriesLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={idx} 
                    to={link.path} 
                    onClick={() => setMobileMenuOpen(false)} 
                    className={`mobile-premium-item ${isActive ? 'active-dropdown-item' : ''}`}
                  >
                    <Icon size={18} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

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
