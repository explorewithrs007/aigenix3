import React from 'react';
import { partners } from '../data/websiteData.js';

export default function PartnersSection() {
  return (
    <section className="partners-section light-section">
      <div className="marquee" aria-label="Technology partners">
        {[...partners, ...partners].map((partner, index) => <span key={`${partner}-${index}`}>{partner}</span>)}
      </div>
    </section>
  );
}
