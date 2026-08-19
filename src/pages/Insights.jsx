import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { insightsData, featuredInsight } from '../data/insightsData';
import '../styles/Insights.css';

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Toast timer cleanup
  useEffect(() => {
    let timer;
    if (showToast) {
      timer = setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }
    return () => clearTimeout(timer);
  }, [showToast]);

  const categories = ['ALL', 'LOGISTICS', 'TECHNOLOGY', 'TRANSPORTATION', 'SUPPLY CHAIN', 'WAREHOUSING'];

  const filteredInsights = activeCategory === 'ALL' 
    ? insightsData 
    : insightsData.filter(insight => insight.category === activeCategory);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmailError('');
    
    if (!email.trim()) {
      setEmailError('Please enter your email address.');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    // Success
    setEmail('');
    setShowToast(true);
  };

  return (
    <main className="insights-page">
      {/* 1. Hero Section */}
      <section className="insights-hero">
        <div className="container">
          <h1 className="insights-heading">LOGISTICS INSIGHTS</h1>
          <p className="insights-subtitle">
            Stay ahead with smarter logistics.
          </p>
          <p className="insights-desc">
            Stay informed about global supply chains, transportation, technology and the future of logistics.
          </p>
        </div>
      </section>

      {/* 2. Featured Insight */}
      <section className="featured-insight-section">
        <div className="container" style={{ padding: '0 20px' }}>
          <Link to={`/insights/${featuredInsight.id}`} className="featured-card">
            <div className="featured-image-wrapper">
              <img src={featuredInsight.image} alt={featuredInsight.title} className="featured-image" />
            </div>
            <div className="featured-content">
              <span className="category-badge">{featuredInsight.category}</span>
              <h2 className="featured-title">{featuredInsight.title}</h2>
              <p className="featured-desc">{featuredInsight.shortDesc}</p>
              <div className="featured-meta">
                {featuredInsight.date} &nbsp;•&nbsp; {featuredInsight.readTime}
              </div>
              <div className="read-more-link">
                READ FULL ARTICLE <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 3 & 4. Latest Insights & Category Filter */}
      <section className="latest-insights-section">
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div className="insights-header">
            <h2 className="section-title">LATEST INSIGHTS</h2>
            <div className="category-filters">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="insights-grid">
            {filteredInsights.map((insight) => (
              <Link to={`/insights/${insight.id}`} key={insight.id} className="insight-card">
                <div className="insight-image-wrapper">
                  <img src={insight.image} alt={insight.title} className="insight-image" />
                </div>
                <div className="insight-content">
                  <div className="insight-meta">
                    <span className="category-badge">{insight.category}</span>
                    <span className="insight-date">{insight.date}</span>
                  </div>
                  <h3 className="insight-title">{insight.title}</h3>
                  <p className="insight-desc">{insight.shortDesc}</p>
                  <div className="read-more-link" style={{ marginTop: 'auto' }}>
                    READ FULL ARTICLE <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {filteredInsights.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
              No insights found for this category.
            </div>
          )}
        </div>
      </section>

      {/* 5. Newsletter Section */}
      <section className="newsletter-section">
        <div className="container newsletter-container">
          <h2 className="newsletter-heading">STAY AHEAD OF THE LOGISTICS INDUSTRY</h2>
          <p className="newsletter-text">
            Get the latest logistics insights and industry updates delivered to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-group">
              <input 
                type="email" 
                className={`newsletter-input ${emailError ? 'error' : ''}`}
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
              />
              {emailError && <span className="newsletter-error">{emailError}</span>}
            </div>
            <button type="submit" className="newsletter-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>

      {/* Toast Notification */}
      <div className={`insight-toast ${showToast ? 'show' : ''}`}>
        <CheckCircle2 size={24} className="toast-icon" />
        <p>You're subscribed successfully!</p>
      </div>
    </main>
  );
};

export default Insights;
