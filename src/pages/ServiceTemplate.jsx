import React from 'react';
import { useParams } from 'react-router-dom';
import '../styles/Hero.css'; // Reuse hero styles for quick banner

const ServiceTemplate = () => {
  const { serviceName } = useParams();
  
  const formatTitle = (str) => {
    return str
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div style={{ paddingTop: '80px', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-primary-dark)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--color-accent)' }}>
          {formatTitle(serviceName || 'Service')}
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Detailed page for {formatTitle(serviceName || 'service')} logistics solutions coming soon.
        </p>
      </div>
    </div>
  );
};

export default ServiceTemplate;
