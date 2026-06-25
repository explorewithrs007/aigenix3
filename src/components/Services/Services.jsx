import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { services } from '../../data/siteData.js';

export default function Services() {
  return (
    <section className="section section-dark services-section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Implementation services</p>
          <h2 className="section-title" id="services-title">
            AI Solutions That Deliver Real Impact
          </h2>
        </Reveal>
        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal className="service-card" delay={index * 0.05} key={service.title}>
              <div className="service-icon" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
