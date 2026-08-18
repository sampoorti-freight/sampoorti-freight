import React from 'react';
import { ArrowRight, Plane, Ship, Truck, Package, ShieldCheck, MapPin } from 'lucide-react';
import '../styles/ServiceBento.css';

const services = [
  {
    id: '01',
    title: 'AIR FREIGHT',
    desc: 'Fast international air cargo solutions.',
    icon: <Plane size={32} />,
    size: 'large',
    bg: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'OCEAN FREIGHT',
    desc: 'Reliable FCL and LCL shipping worldwide.',
    icon: <Ship size={32} />,
    size: 'medium',
    bg: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'ROAD TRANSPORT',
    desc: 'Flexible domestic and cross-border transportation.',
    icon: <Truck size={32} />,
    size: 'small',
    bg: ''
  },
  {
    id: '04',
    title: 'WAREHOUSING',
    desc: 'Secure storage, fulfillment and inventory management.',
    icon: <Package size={32} />,
    size: 'medium',
    bg: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '05',
    title: 'CUSTOMS',
    desc: 'Smooth documentation and handling.',
    icon: <ShieldCheck size={32} />,
    size: 'small',
    bg: ''
  },
  {
    id: '06',
    title: 'LAST-MILE',
    desc: 'Reliable delivery to final destination.',
    icon: <MapPin size={32} />,
    size: 'small',
    bg: ''
  }
];

const ServiceBento = () => {
  return (
    <section className="services-section">
      <div className="container">
        <div className="services-header">
          <div className="section-eyebrow">OUR SERVICES</div>
          <h2 className="section-heading">END-TO-END<br/>LOGISTICS SOLUTIONS.</h2>
          <p className="section-description">
            From first mile to final destination, we coordinate every movement with precision.
          </p>
        </div>

        <div className="bento-grid">
          {services.map((service) => (
            <div key={service.id} className={`bento-card size-${service.size}`}>
              {service.bg && (
                <div 
                  className="bento-bg" 
                  style={{ backgroundImage: `url(${service.bg})` }}
                ></div>
              )}
              <div className="bento-overlay"></div>
              
              <div className="bento-content">
                <div className="bento-top">
                  <div className="bento-icon">{service.icon}</div>
                  <span className="bento-number">{service.id}</span>
                </div>
                <div className="bento-bottom">
                  <h3 className="bento-title">{service.title}</h3>
                  <p className="bento-desc">{service.desc}</p>
                  <div className="bento-arrow">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceBento;
