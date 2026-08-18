import React, { useEffect, useState, useRef } from 'react';
import '../styles/Stats.css';

const StatItem = ({ label, value, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const statRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (statRef.current) {
      observer.observe(statRef.current);
    }

    return () => {
      if (statRef.current) {
        observer.unobserve(statRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, value, duration]);

  return (
    <div className="stat-item" ref={statRef}>
      <div className="stat-value">
        {count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="stats-background"></div>
      <div className="container stats-container">
        <StatItem value="120" suffix="+" label="COUNTRIES SERVED" />
        <StatItem value="18" suffix="K+" label="SHIPMENTS DELIVERED" />
        <StatItem value="97" suffix="%" label="ON-TIME DELIVERY" />
        <StatItem value="24" suffix="/7" label="GLOBAL SUPPORT" />
      </div>
    </section>
  );
};

export default Stats;
