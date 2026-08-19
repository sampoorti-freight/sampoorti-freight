import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Emily Thompson',
    company: 'Global Retail Solutions',
    text: '"SAMPOORTI transformed our supply chain. Their ground shipping network is unparalleled, ensuring our products reach retail shelves faster than ever. A truly professional logistics partner."',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Robert Davis',
    company: 'TechCorp Manufacturing',
    text: '"When it comes to international air freight, we trust no one else. Their real-time tracking and dedicated account management have eliminated the stress from our global distribution."',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Amanda Martinez',
    company: 'Fresh Foods Imports',
    text: '"Their temperature-controlled warehousing and seamless ocean freight capabilities allow us to import perishables with confidence. They are an integral part of our business success."',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
  }
];

const AboutTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="about-testimonials">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Testimonials</h2>
        </div>
        
        <div 
          className="testimonial-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div key={currentIndex} className="testimonial-content fade-slide">
            <img 
              src={testimonials[currentIndex].image} 
              alt={testimonials[currentIndex].name} 
              className="testimonial-image" 
            />
            <p className="testimonial-text">{testimonials[currentIndex].text}</p>
            <div className="testimonial-author">
              <h4>{testimonials[currentIndex].name}</h4>
              <span>{testimonials[currentIndex].company}</span>
            </div>
          </div>
          
          <div className="testimonial-controls">
            <button onClick={prevTestimonial} className="testimonial-btn" aria-label="Previous testimonial">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextTestimonial} className="testimonial-btn" aria-label="Next testimonial">
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                className={`testimonial-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonials;
