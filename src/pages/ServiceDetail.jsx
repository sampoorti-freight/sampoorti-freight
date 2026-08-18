import React from 'react';
import { useParams } from 'react-router-dom';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  
  // Convert URL slug to title case
  const title = serviceId 
    ? serviceId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Service';

  return (
    <main style={{ paddingTop: '120px', minHeight: '60vh', textAlign: 'center' }}>
      <div className="container">
        <h1>{title}</h1>
        <p style={{ marginTop: '20px', color: 'var(--color-text-muted)' }}>
          Detailed page for {title} services is currently under construction.
        </p>
      </div>
    </main>
  );
};

export default ServiceDetail;
