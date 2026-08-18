import React from 'react';
import '../styles/GlobalNetwork.css';

const GlobalNetwork = () => {
  return (
    <section className="network-section">
      <div className="container">
        <div className="network-header">
          <h2 className="section-heading">CONNECTED TO THE WORLD.</h2>
        </div>
        
        <div className="map-container">
          {/* Stylized world map background */}
          <div className="world-map"></div>
          
          {/* Route Lines (SVG) */}
          <svg className="route-lines" viewBox="0 0 1000 500">
            {/* Asia to Europe */}
            <path className="route-path" d="M 750,250 Q 600,100 480,180" />
            {/* Europe to North America */}
            <path className="route-path" d="M 480,180 Q 350,150 250,220" />
            {/* Asia to Middle East */}
            <path className="route-path" d="M 750,250 Q 650,300 580,260" />
            {/* North America to Asia (Pacific) */}
            <path className="route-path" d="M 150,250 Q 50,200 0,250" />
            <path className="route-path" d="M 1000,250 Q 900,200 750,250" />
          </svg>
          
          {/* Glowing Location Points */}
          <div className="location-point" style={{ top: '50%', left: '75%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">SINGAPORE</span>
          </div>
          
          <div className="location-point" style={{ top: '48%', left: '70%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">MUMBAI</span>
          </div>
          
          <div className="location-point" style={{ top: '52%', left: '58%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">DUBAI</span>
          </div>
          
          <div className="location-point" style={{ top: '36%', left: '48%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">ROTTERDAM</span>
          </div>
          
          <div className="location-point" style={{ top: '38%', left: '46%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">LONDON</span>
          </div>
          
          <div className="location-point" style={{ top: '44%', left: '25%' }}>
            <div className="point-pulse"></div>
            <span className="location-label">NEW YORK</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalNetwork;
