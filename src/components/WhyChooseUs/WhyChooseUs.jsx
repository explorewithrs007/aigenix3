import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { whyChoose } from '../../data/siteData.js';

export default function WhyChooseUs() {
  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="wrap split-layout">
        <Reveal className="split-copy">
          <p className="eyebrow">Why Aigenix</p>
          <h2 className="section-title left" id="why-title">
            Why Businesses Choose Aigenix
          </h2>
          <p>
            We focus on AI that can be used by real teams, measured by business leaders,
            and improved as your company grows.
          </p>
        </Reveal>
        <div className="why-grid">
          {whyChoose.map((item, index) => (
            <Reveal className="why-card" delay={index * 0.06} key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
