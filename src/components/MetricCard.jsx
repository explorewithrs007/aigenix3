import React from 'react';
import { motion } from 'framer-motion';

export default function MetricCard({ value, label, className = '', delay = 0 }) {
  return (
    <motion.article
      className={`metric-card ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, borderColor: 'rgba(157, 124, 255, 0.42)' }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.8 + delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        <strong className="metric-card-value">
          {value}
        </strong>
        <span className="metric-card-label">
          {label}
        </span>
      </motion.div>
    </motion.article>
  );
}
