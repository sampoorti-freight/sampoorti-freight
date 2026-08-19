import React from 'react';

const processSteps = [
  {
    id: '01',
    title: 'REQUEST A QUOTE',
    desc: 'Provide your shipment details and our logistics team will quickly supply a tailored transportation solution and competitive pricing.'
  },
  {
    id: '02',
    title: 'PLAN & SHIP',
    desc: 'We coordinate the pickup, secure your cargo, handle all customs paperwork, and dispatch your goods via optimized routes.'
  },
  {
    id: '03',
    title: 'TRACK YOUR DELIVERY',
    desc: 'Monitor your shipment\'s progress in real-time through our advanced tracking system until it arrives safely at its destination.'
  }
];

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">How It Works</h2>
        </div>
        
        <div className="process-grid">
          {processSteps.map((step) => (
            <div key={step.id} className="process-step">
              <div className="step-number">{step.id}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
