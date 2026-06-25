import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { caseStudies } from '../../data/siteData.js';

export default function CaseStudies() {
  return (
    <section className="section section-dark cases-section" id="case-studies" aria-labelledby="cases-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Case studies</p>
          <h2 className="section-title" id="cases-title">
            AI Solutions In Action
          </h2>
        </Reveal>
        <div className="case-grid">
          {caseStudies.map((study, index) => (
            <Reveal className="case-card" delay={index * 0.06} key={study.title}>
              <h3>{study.title}</h3>
              <dl>
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problem}</dd>
                </div>
                <div>
                  <dt>Solution</dt>
                  <dd>{study.solution}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{study.outcome}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
