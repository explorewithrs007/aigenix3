import React from 'react';
import { motion } from 'framer-motion';
import { workflowSteps } from '../data/websiteData.js';

export default function WorkflowSection() {
  return (
    <section className="site-section light-section" id="workflow">
      <div className="section-inner">
        <p className="section-kicker purple">How AI works</p>
        <h2 className="editorial-heading">One workflow.<br />Infinite possibilities.</h2>
        <div className="workflow-strip">
          {workflowSteps.map((step, index) => (
            <motion.div className="workflow-step" key={step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
