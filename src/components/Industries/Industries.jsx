import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { industries } from '../../data/siteData.js';

export default function Industries() {
  return (
    <section className="section industries-section" id="industries" aria-labelledby="industries-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Trusted industries</p>
          <h2 className="section-title" id="industries-title">
            Built for Modern Businesses
          </h2>
        </Reveal>
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <Reveal className="industry-card" delay={index * 0.05} key={industry}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{industry}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
