import React from 'react';
import { processSteps } from '../data/websiteData.js';

export default function ProcessSection() {
  return (
    <section className="site-section light-section" id="process">
      <div className="section-inner">
        <p className="section-kicker purple">Process</p>
        <h2 className="editorial-heading">Five phases.<br />Thirty days to launch.</h2>
        <div className="timeline">
          {processSteps.map((step, index) => (
            <article key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
