import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    name: 'Michael Chang',
    company: 'Global Retail Solutions',
    text: '"Sampoorti has helped us simplify our international shipments and improve delivery visibility across multiple regions. A truly professional logistics partner."',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    company: 'TechCorp Manufacturing',
    text: '"When it comes to international air freight, we trust no one else. Their real-time tracking and dedicated account management have eliminated the stress from our global distribution."',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'David Rodriguez',
    company: 'Fresh Foods Imports',
    text: '"Their temperature-controlled warehousing and seamless ocean freight capabilities allow us to import perishables with confidence. They are an integral part of our business success."',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop',
  }
];

const IndustriesTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  return (
    <section className="industries-testimonials-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Testimonials</h2>
        </div>
        
        <div className="testimonials-wrapper">
          <button onClick={prevTestimonial} className="testimonial-nav-btn testimonial-prev" aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>
          
          <div className="testimonial-slide">
            <img 
              src={testimonialsData[currentIndex].image} 
              alt={testimonialsData[currentIndex].name} 
              className="testimonial-avatar" 
            />
            <div className="testimonial-author">
              {testimonialsData[currentIndex].name}
            </div>
            <p className="testimonial-quote">{testimonialsData[currentIndex].text}</p>
          </div>
          
          <button onClick={nextTestimonial} className="testimonial-nav-btn testimonial-next" aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default IndustriesTestimonials;
