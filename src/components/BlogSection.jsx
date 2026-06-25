import React from 'react';
import { articles } from '../data/websiteData.js';

export default function BlogSection() {
  return (
    <section className="site-section light-section">
      <div className="section-inner">
        <p className="section-kicker purple">Insights</p>
        <h2 className="editorial-heading">Ideas for the<br />automation era.</h2>
        <div className="blog-grid">
          {articles.map(([title, copy], index) => (
            <article className="blog-card" key={title}>
              <div className="blog-image">{String(index + 1).padStart(2, '0')}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span>Read insight →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
