import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { processSteps } from '../../data/siteData.js';

export default function Process() {
  return (
    <section className="section process-section" aria-labelledby="process-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Delivery model</p>
          <h2 className="section-title" id="process-title">
            How We Work
          </h2>
        </Reveal>
        <div className="process-line">
          {processSteps.map((step, index) => (
            <Reveal className="process-step" delay={index * 0.08} key={step.title}>
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
