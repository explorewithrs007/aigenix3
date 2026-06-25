import React from 'react';
import { motion } from 'framer-motion';
import { problemStats } from '../data/websiteData.js';

export default function ProblemSection() {
  return (
    <section className="site-section dark-section" id="problem">
      <div className="section-inner">
        <motion.p className="section-kicker" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>The hidden cost</motion.p>
        <motion.h2 className="editorial-heading light-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Manual work isn't expensive.<br />It's compounding inefficiency.
        </motion.h2>
        <div className="stat-grid">
          {problemStats.map((stat, index) => (
            <motion.article className="dark-card stat-card" key={stat.label} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
