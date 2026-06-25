import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/websiteData.js';

export default function ServicesSection() {
  return (
    <section className="site-section light-section" id="services">
      <div className="section-inner">
        <p className="section-kicker purple">Services</p>
        <h2 className="editorial-heading">Seven solutions.<br />One intelligent ecosystem.</h2>
        <div className="service-grid">
          {services.map(([number, title, copy], index) => (
            <motion.article className={`service-tile ${index === 1 ? 'featured' : ''}`} key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
