import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const ServiceDetailContent = ({ contentImage, mainHeading, description, features }) => {
  return (
    <section className="service-detail-section">
      <div className="container">
        <div className="service-detail-grid">
          <div className="service-detail-image-col">
            <img src={contentImage} alt={mainHeading} className="service-main-image" />
          </div>
          
          <div className="service-detail-text-col">
            <h2 className="service-main-heading">{mainHeading}</h2>
            
            {description.map((paragraph, index) => (
              <p key={index} className="service-description">{paragraph}</p>
            ))}
            
            <ul className="service-features-list">
              {features.map((feature, index) => (
                <li key={index}>
                  <Check size={20} className="check-icon" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>
            
            <Link to="/quote" className="btn btn-primary btn-large">
              GET A QUOTE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailContent;
