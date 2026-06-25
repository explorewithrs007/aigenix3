import React from 'react';
import { motion } from 'framer-motion';

export default function CaseStudySection() {
  return (
    <section className="site-section dark-section" id="case-studies">
      <div className="section-inner case-layout">
        <div>
          <p className="section-kicker">Case study</p>
          <h2 className="editorial-heading light-heading">One system.<br />Thousands of hours saved.</h2>
        </div>
        <motion.div className="dashboard-card" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="dashboard-header"><span /><span /><span /></div>
          <div className="dashboard-grid">
            <div><strong>57,500</strong><span>Tasks Automated</span></div>
            <div><strong>$30k+</strong><span>Annual Savings</span></div>
            <div><strong>85%</strong><span>Productivity Increase</span></div>
          </div>
          <div className="dashboard-bars"><i /><i /><i /><i /><i /></div>
        </motion.div>
      </div>
    </section>
  );
}
