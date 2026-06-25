import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import { faqs } from '../../data/siteData.js';

export default function FAQ() {
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <Reveal className="faq-heading">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title left" id="faq-title">
            Answers for AI Implementation Buyers
          </h2>
        </Reveal>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal as="article" className="faq-item" delay={index * 0.05} key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
