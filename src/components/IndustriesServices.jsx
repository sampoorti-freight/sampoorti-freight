import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Ship, Truck, Warehouse, Package, Caravan } from 'lucide-react';

const servicesList = [
  {
    id: 1,
    title: 'AIR FREIGHT',
    desc: 'Fast and reliable international air freight solutions for your time-sensitive shipments.',
    icon: <Plane size={48} strokeWidth={1.5} />,
    link: '/services/air-freight'
  },
  {
    id: 2,
    title: 'OCEAN FREIGHT',
    desc: 'Cost-effective sea transport handling full container loads and loose cargo efficiently.',
    icon: <Ship size={48} strokeWidth={1.5} />,
    link: '/services/ocean-freight'
  },
  {
    id: 3,
    title: 'GROUND SHIPPING',
    desc: 'Extensive road networks ensuring safe domestic deliveries across borders.',
    icon: <Truck size={48} strokeWidth={1.5} />,
    link: '/services/ground-shipping'
  },
  {
    id: 4,
    title: 'WAREHOUSING',
    desc: 'Secure storage and distribution facilities equipped with advanced inventory systems.',
    icon: <Warehouse size={48} strokeWidth={1.5} />,
    link: '/services/warehousing'
  },
  {
    id: 5,
    title: 'STORAGE',
    desc: 'Short and long-term storage solutions with temperature-controlled environments.',
    icon: <Package size={48} strokeWidth={1.5} />,
    link: '/services/storage'
  },
  {
    id: 6,
    title: 'DELIVERY VAN',
    desc: 'Last-mile delivery and express courier services for smaller parcels and packages.',
    icon: <Caravan size={48} strokeWidth={1.5} />,
    link: '/services/delivery-van'
  }
];

const IndustriesServices = () => {
  return (
    <section className="industries-services-section">
      <div className="container">
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.id} className="service-block">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <div className="service-block-content">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
                <Link to={service.link} className="service-link">Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesServices;
