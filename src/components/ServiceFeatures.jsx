import React from 'react';

const ServiceFeatures = ({ serviceTitle, whyChooseIcons }) => {
  return (
    <section className="why-choose-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Why Choose Our {serviceTitle}</h2>
        </div>
        
        <div className="why-choose-grid">
          {whyChooseIcons.map((block, index) => (
            <div key={index} className="feature-block">
              <div className="feature-icon-wrapper">
                {block.icon}
              </div>
              <h4>{block.title}</h4>
              <p>{block.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceFeatures;
