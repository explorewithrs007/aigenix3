import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { faqs } from '../data/websiteData.js';

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="site-section light-section">
      <div className="section-inner faq-layout">
        <div>
          <p className="section-kicker purple">FAQ</p>
          <h2 className="editorial-heading">Questions,<br />answered.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className="faq-item" key={question}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)}>
                {question}<span>{open === index ? '−' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === index && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    {answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
