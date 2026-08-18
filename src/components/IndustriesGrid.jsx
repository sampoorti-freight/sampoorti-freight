import React from 'react';

const industryCards = [
  {
    id: 1,
    title: 'Storage',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Air Transports',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Cargo Transports',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Cargo Ship',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Warehousing',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Storage',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop'
  }
];

const IndustriesGrid = () => {
  return (
    <section className="industries-grid-section">
      <div className="container">
        <div className="industries-grid">
          {industryCards.map((card) => (
            <div key={card.id} className="industry-card">
              <img src={card.image} alt={card.title} className="industry-card-image" />
              <div className="industry-card-overlay"></div>
              <div className="industry-card-content">
                <h3>{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;
