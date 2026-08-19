import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import servicesData from '../data/servicesData.jsx';
import ServiceHero from '../components/ServiceHero';
import ServiceDetailContent from '../components/ServiceDetailContent';
import ServiceFeatures from '../components/ServiceFeatures';
import HowItWorks from '../components/HowItWorks';
import ServiceCTA from '../components/ServiceCTA';
import '../styles/Service.css';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  // Scroll to top on mount or route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  // Handle invalid service routes
  if (!service) {
    return (
      <main style={{ paddingTop: '150px', minHeight: '60vh', textAlign: 'center', backgroundColor: '#f5f6f7' }}>
        <div className="container">
          <h1 style={{ color: '#071c2d', fontSize: '3rem', marginBottom: '20px' }}>Service Not Found</h1>
          <p style={{ color: '#64748b', fontSize: '1.2rem', marginBottom: '30px' }}>
            We could not find the logistics service you are looking for.
          </p>
          <Link to="/" className="btn btn-primary">RETURN HOME</Link>
        </div>
      </main>
    );
  }

  return (
    <div className="service-page">
      <ServiceHero 
        title={service.title} 
        heroImage={service.heroImage} 
      />
      
      <ServiceDetailContent 
        contentImage={service.contentImage}
        mainHeading={service.mainHeading}
        description={service.description}
        features={service.features}
      />
      
      <ServiceFeatures 
        serviceTitle={service.title} 
        whyChooseIcons={service.whyChooseIcons} 
      />
      
      <HowItWorks />
      
      <ServiceCTA />
    </div>
  );
};

export default ServiceDetail;
