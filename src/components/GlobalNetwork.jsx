import React, { useState, useEffect } from 'react';
import '../styles/GlobalNetwork.css';
import { Circle, Info, MapPin } from 'lucide-react';

const GlobalNetwork = () => {
  const [activeCityId, setActiveCityId] = useState('new-york');
  const [hoveredCityId, setHoveredCityId] = useState(null);

  const cities = [
    {
      id: 'los-angeles',
      name: 'LOS ANGELES',
      x: 18,
      y: 40,
      isPrimary: false,
      info: 'Major Pacific Gateway | Ocean • Air'
    },
    {
      id: 'new-york',
      name: 'NEW YORK',
      x: 28,
      y: 35,
      isPrimary: true,
      info: 'Global Headquarters | 24/7 Operations'
    },
    {
      id: 'london',
      name: 'LONDON',
      x: 48,
      y: 28,
      isPrimary: true,
      info: 'European Hub | Air • Road'
    },
    {
      id: 'rotterdam',
      name: 'ROTTERDAM',
      x: 50,
      y: 30,
      isPrimary: true,
      info: 'Mega Port Facility | Ocean • Rail'
    },
    {
      id: 'frankfurt',
      name: 'FRANKFURT',
      x: 51.5,
      y: 31.5,
      isPrimary: false,
      info: 'Air Freight Center | High Value Cargo'
    },
    {
      id: 'dubai',
      name: 'DUBAI',
      x: 62,
      y: 45,
      isPrimary: true,
      info: 'Middle East Hub | Air • Ocean'
    },
    {
      id: 'mumbai',
      name: 'MUMBAI',
      x: 70,
      y: 50,
      isPrimary: true,
      info: 'South Asia Gateway | Port • Air'
    },
    {
      id: 'singapore',
      name: 'SINGAPORE',
      x: 78,
      y: 60,
      isPrimary: true,
      info: 'APAC Operations | Transshipment'
    },
    {
      id: 'shanghai',
      name: 'SHANGHAI',
      x: 82,
      y: 45,
      isPrimary: false,
      info: 'Major Export Hub | Ocean • Air'
    },
    {
      id: 'tokyo',
      name: 'TOKYO',
      x: 88,
      y: 40,
      isPrimary: false,
      info: 'Tech & High Value Logistics'
    }
  ];

  const primaryCycle = ['new-york', 'london', 'rotterdam', 'dubai', 'mumbai', 'singapore'];

  // Auto-cycle through primary hubs
  useEffect(() => {
    if (hoveredCityId) return; // Pause auto-cycle when hovering

    const interval = setInterval(() => {
      setActiveCityId((prev) => {
        const currentIndex = primaryCycle.indexOf(prev);
        const nextIndex = (currentIndex + 1) % primaryCycle.length;
        return primaryCycle[nextIndex];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [hoveredCityId]);

  return (
    <section className="network-section">
      <div className="container">
        
        {/* Enhanced Header */}
        <div className="network-header">
          <span className="network-eyebrow">GLOBAL LOGISTICS NETWORK</span>
          <h2 className="section-heading">CONNECTED TO THE WORLD.</h2>
          <div className="heading-underline"></div>
          <p className="network-subtitle">
            Connecting businesses to major markets through a reliable global freight and logistics network.
          </p>
        </div>
        
        {/* Premium Dashboard Map Container */}
        <div className="map-dashboard-container">
          
          {/* Top Overlays */}
          <div className="map-status-indicator">
            <span className="status-dot"></span>
            NETWORK OPERATIONAL
          </div>

          <div className="map-legend">
            <div className="legend-item"><span className="legend-marker primary"></span> ACTIVE HUB</div>
            <div className="legend-item"><span className="legend-line primary"></span> PRIMARY ROUTE</div>
            <div className="legend-item"><span className="legend-line secondary"></span> SECONDARY ROUTE</div>
          </div>

          {/* Map Visuals */}
          <div className="map-visuals-wrapper">
            {/* Extremely simple base64 world map silhouette to ensure performance and avoid giant paths */}
            <div className="world-map-silhouette"></div>
            
            {/* SVG Routes */}
            <svg className="global-route-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255, 107, 26, 0.2)" />
                  <stop offset="50%" stopColor="rgba(255, 107, 26, 0.8)" />
                  <stop offset="100%" stopColor="rgba(255, 107, 26, 0.2)" />
                </linearGradient>
              </defs>

              {/* Primary Routes */}
              <path className="route-primary" d="M 28 35 Q 38 25 48 28" /> {/* NY -> London */}
              <path className="route-primary" d="M 48 28 Q 49 25 50 30" /> {/* London -> Rotterdam */}
              <path className="route-primary" d="M 50 30 Q 55 40 62 45" /> {/* Rotterdam -> Dubai */}
              <path className="route-primary" d="M 62 45 Q 65 42 70 50" /> {/* Dubai -> Mumbai */}
              <path className="route-primary" d="M 70 50 Q 75 55 78 60" /> {/* Mumbai -> Singapore */}

              {/* Secondary Routes */}
              <path className="route-secondary" d="M 18 40 Q 50 20 88 40" /> {/* LA -> Tokyo */}
              <path className="route-secondary" d="M 82 45 Q 80 55 78 60" /> {/* Shanghai -> Singapore */}
              <path className="route-secondary" d="M 62 45 Q 56 35 51.5 31.5" /> {/* Dubai -> Frankfurt */}
              <path className="route-secondary" d="M 70 50 Q 60 45 50 30" /> {/* Mumbai -> Rotterdam */}

              {/* Animated Shipment Dots (running along primary paths) */}
              <circle className="shipment-dot" r="0.6" fill="#FFF">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 28 35 Q 38 25 48 28" />
              </circle>
              <circle className="shipment-dot" r="0.6" fill="#FFF">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 50 30 Q 55 40 62 45" />
              </circle>
              <circle className="shipment-dot" r="0.6" fill="#FFF">
                <animateMotion dur="5s" repeatCount="indefinite" path="M 70 50 Q 75 55 78 60" />
              </circle>
            </svg>
            
            {/* Location Markers */}
            {cities.map((city) => {
              const isActive = activeCityId === city.id;
              const isHovered = hoveredCityId === city.id;
              const showTooltip = isActive || isHovered;

              return (
                <div 
                  key={city.id}
                  className={`city-marker-wrapper ${isActive ? 'active' : ''} ${city.isPrimary ? 'primary' : 'secondary'}`}
                  style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  onMouseEnter={() => setHoveredCityId(city.id)}
                  onMouseLeave={() => setHoveredCityId(null)}
                >
                  <div className="city-pulse-ring"></div>
                  <div className="city-dot"></div>
                  
                  <div className={`city-label ${isActive ? 'highlight' : ''}`}>
                    {city.name}
                  </div>

                  {/* Hover Tooltip */}
                  <div className={`city-tooltip ${showTooltip ? 'visible' : ''}`}>
                    <div className="tooltip-header">{city.name}</div>
                    <div className="tooltip-desc">{city.info}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Network Statistics */}
        <div className="network-statistics">
          <div className="stat-card">
            <h3 className="stat-number">150+</h3>
            <p className="stat-label">GLOBAL DESTINATIONS</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">45+</h3>
            <p className="stat-label">COUNTRIES SERVED</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">24/7</h3>
            <p className="stat-label">NETWORK OPERATIONS</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">99.8%</h3>
            <p className="stat-label">SHIPMENT VISIBILITY</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default GlobalNetwork;
