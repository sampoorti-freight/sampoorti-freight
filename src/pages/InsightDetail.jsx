import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { insightsData, featuredInsight } from '../data/insightsData';
import '../styles/Insights.css';

const InsightDetail = () => {
  const { articleId } = useParams();
  
  // Find article in either featured or regular insights array
  const article = featuredInsight.id === articleId 
    ? featuredInsight 
    : insightsData.find(a => a.id === articleId);

  // Scroll to top on mount or route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  if (!article) {
    return (
      <main className="article-detail-page" style={{ paddingTop: '150px', minHeight: '60vh', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: '#071c2d', fontSize: '3rem', marginBottom: '20px' }}>Article Not Found</h1>
          <p style={{ color: '#64748b', fontSize: '1.2rem', marginBottom: '30px' }}>
            We could not find the insight you are looking for.
          </p>
          <Link to="/insights" className="btn btn-primary">BACK TO INSIGHTS</Link>
        </div>
      </main>
    );
  }

  // Split content by double newlines to render proper paragraphs
  const paragraphs = article.content.split('\n\n').filter(p => p.trim() !== '');

  return (
    <main className="article-detail-page">
      <section className="article-hero">
        <div className="container">
          <div className="article-meta">
            <span className="category-badge" style={{ marginBottom: 0 }}>{article.category}</span>
            <span className="article-date">{article.date}</span>
          </div>
          <h1 className="article-title">{article.title}</h1>
        </div>
      </section>

      <div className="article-image-container">
        <img src={article.image} alt={article.title} className="article-main-image" />
      </div>

      <article className="article-content">
        {paragraphs.map((para, index) => (
          <p key={index}>{para.trim()}</p>
        ))}
      </article>

      <div className="article-back-container">
        <Link to="/insights" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={18} />
          BACK TO INSIGHTS
        </Link>
      </div>
    </main>
  );
};

export default InsightDetail;
